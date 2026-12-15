"use client";

import { useActionState, useState } from "react";
import { Check } from "lucide-react";
import { sendContactMessage, type ContactState } from "../../lib/contact";
import { dictionaries, type Locale } from "../../lib/i18n";

const initialState: ContactState = { status: "idle" };

export default function ContactForm({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].form;
  const [state, formAction, isPending] = useActionState(sendContactMessage, initialState);
  // When the form was opened; the server rejects submissions that come too fast.
  const [startedAt] = useState(() => Date.now());

  if (state.status === "success") {
    return (
      <div className="contact-success" role="status">
        <span className="contact-success-icon">
          <Check size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p>{t.success}</p>
      </div>
    );
  }

  const errors = state.fieldErrors ?? {};
  const values = state.values;

  return (
    // key: remount after each response so defaultValue refills the fields.
    <form key={JSON.stringify(values)} action={formAction} className="contact-form" noValidate>
      <div className="contact-row">
        <label className="contact-field">
          <span>{t.name}</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={values?.name}
            required
            minLength={2}
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <small>{errors.name}</small>}
        </label>

        <label className="contact-field">
          <span>{t.email}</span>
          <input
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            defaultValue={values?.email}
            required
            maxLength={200}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <small>{errors.email}</small>}
        </label>
      </div>

      <label className="contact-field">
        <span>{t.message}</span>
        <textarea
          name="message"
          rows={5}
          defaultValue={values?.message}
          required
          minLength={10}
          maxLength={2000}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <small>{errors.message}</small>}
      </label>

      {/* Spam traps, hidden from people */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="contact-honeypot"
        aria-hidden="true"
      />
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="locale" value={locale} />

      {state.message && (
        <p className="contact-error" role="alert">
          {state.message}
        </p>
      )}

      <button type="submit" className="contact-submit" disabled={isPending}>
        {isPending ? t.sending : t.send}
      </button>
    </form>
  );
}
