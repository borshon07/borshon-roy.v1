"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { validateContact, type ContactInput } from "@/lib/validation";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<keyof ContactInput, string>>;

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-graphite/60 px-4 py-3 text-soft placeholder:text-soft/30 focus:border-cyan-neon focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""), // honeypot
    };

    const check = validateContact(payload);
    if (!check.ok) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerMsg(json.error ?? "Something went wrong.");
        if (json.fields) setErrors(json.fields);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setServerMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-2xl border border-electric/40 bg-electric/5 p-8"
      >
        <CheckCircle2 className="text-cyan-neon" size={32} aria-hidden />
        <h3 className="font-display text-2xl font-semibold">Message sent.</h3>
        <p className="text-soft/70">
          Thanks for reaching out. I&apos;ll get back to you soon.
        </p>
        <Button variant="ghost" onClick={() => setStatus("idle")}>
          Send another
        </Button>
      </div>
    );
  }

  const Field = ({
    name,
    label,
    children,
  }: {
    name: keyof ContactInput;
    label: string;
    children: React.ReactNode;
  }) => (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-xs uppercase tracking-widest text-soft/60"
      >
        {label}
      </label>
      {children}
      {errors[name] && (
        <p id={`${name}-err`} className="mt-1 text-sm text-signal">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name">
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined}
          />
        </Field>
        <Field name="email" label="Email">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-err" : undefined}
          />
        </Field>
      </div>
      <Field name="subject" label="Subject">
        <input
          id="subject"
          name="subject"
          className={fieldClass}
          placeholder="What's this about?"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-err" : undefined}
        />
      </Field>
      <Field name="message" label="Message">
        <textarea
          id="message"
          name="message"
          rows={6}
          className={fieldClass}
          placeholder="Tell me about your idea…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-err" : undefined}
        />
      </Field>

      {/* Honeypot, hidden from real users */}
      <div
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-signal">
          {serverMsg}
        </p>
      )}

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
