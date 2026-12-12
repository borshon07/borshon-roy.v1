export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ContactInput }
  | { ok: false; errors: Partial<Record<keyof ContactInput, string>> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(raw: unknown): ValidationResult {
  const o = (raw ?? {}) as Record<string, unknown>;
  const data: ContactInput = {
    name: typeof o.name === "string" ? o.name.trim() : "",
    email: typeof o.email === "string" ? o.email.trim() : "",
    subject: typeof o.subject === "string" ? o.subject.trim() : "",
    message: typeof o.message === "string" ? o.message.trim() : "",
  };
  const errors: Partial<Record<keyof ContactInput, string>> = {};

  if (data.name.length < 2 || data.name.length > 80) errors.name = "Enter your name (2–80 characters).";
  if (!EMAIL_RE.test(data.email) || data.email.length > 120) errors.email = "Enter a valid email address.";
  if (data.subject.length < 3 || data.subject.length > 120) errors.subject = "Subject must be 3–120 characters.";
  if (data.message.length < 10 || data.message.length > 4000) errors.message = "Message must be 10–4000 characters.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}