"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { dictionaries, isLocale } from "./i18n";

type ErrorKey = keyof (typeof dictionaries)["en"]["form"]["errors"];

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  // What the visitor typed, so the form can be refilled after an error.
  values?: { name: string; email: string; message: string };
};

const schema = z.object({
  name: z.string().trim().min(2, "nameShort").max(80, "nameLong"),
  email: z.email("email").max(200, "email"),
  message: z
    .string()
    .trim()
    .min(10, "messageShort")
    .max(2000, "messageLong"),
  // Spam traps: a hidden field people never fill, and the time the form was opened.
  website: z.string().max(0),
  startedAt: z.coerce.number().int().positive(),
});

// Simple in-memory rate limit: 3 messages per IP every 10 minutes.
// Serverless instances don't share memory, so this slows bots down rather
// than being a hard global limit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  // Keep the map from growing without bound.
  if (hits.size > 5000) hits.clear();

  return false;
}

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const localeField = formData.get("locale");
  const errorText = dictionaries[isLocale(localeField) ? localeField : "en"].form.errors;

  const values = {
    name: String(formData.get("name") ?? "").slice(0, 200),
    email: String(formData.get("email") ?? "").slice(0, 200),
    message: String(formData.get("message") ?? "").slice(0, 2000),
  };

  const parsed = schema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    message: formData.get("message") ?? "",
    website: formData.get("website") ?? "",
    startedAt: formData.get("startedAt") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if ((field === "name" || field === "email" || field === "message") && !fieldErrors[field]) {
        fieldErrors[field] = errorText[issue.message as ErrorKey] ?? issue.message;
      }
    }

    // A filled honeypot or a bad timestamp: answer like a success so bots learn nothing.
    if (Object.keys(fieldErrors).length === 0) return { status: "success" };

    return { status: "error", fieldErrors, values };
  }

  const { name, email, message, startedAt } = parsed.data;

  // Submitted faster than a person could type: treat as a bot.
  if (Date.now() - startedAt < 3000) return { status: "success" };

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: errorText.rateLimited,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL");
    return {
      status: "error",
      message: errorText.unavailable,
      values,
    };
  }

  try {
    // Plain text only, so nothing the visitor types is rendered as HTML.
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      throw new Error("send failed");
    }
  } catch {
    return {
      status: "error",
      message: errorText.failed,
      values,
    };
  }

  return { status: "success" };
}
