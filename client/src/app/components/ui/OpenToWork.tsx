"use client";

import { openTalk } from "../../lib/events";
import { dictionaries, type Locale } from "../../lib/i18n";

// Status chip next to the name; it opens the contact form.
export default function OpenToWork({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].header;

  return (
    <button type="button" className="work-status" onClick={openTalk} aria-label={t.statusAria}>
      <span className="work-status-dot" aria-hidden="true" />
      <span>{t.status}</span>
    </button>
  );
}
