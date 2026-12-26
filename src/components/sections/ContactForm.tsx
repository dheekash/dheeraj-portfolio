"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";
import { Check, Loader2, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = { name?: string; email?: string; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IDS = { name: "contact-name", email: "contact-email", message: "contact-message" } as const;

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label} (required)</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Short form with visible labels. Email stays the primary route. */
export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [company, setCompany] = useState(""); // honeypot, hidden from people
  const [sent, setSent] = useState({ name: "", email: "" });
  const doneTitle = useRef<HTMLParagraphElement>(null);

  /* The form is replaced by its ending, so keyboard and screen-reader users land on it,
     and it is brought into the middle of the screen (the page is now shorter). */
  useEffect(() => {
    const el = doneTitle.current;
    if (status !== "success" || !el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center" });
  }, [status]);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const t = { name: values.name.trim(), email: values.email.trim(), message: values.message.trim() };
    const next: Errors = {};
    if (!t.name) next.name = "Enter your name.";
    if (!t.email) next.email = "Enter your email address.";
    else if (!EMAIL_RE.test(t.email)) next.email = "Enter an email address like name@company.com.";
    if (!t.message) next.message = "Enter a message.";
    return { t, next };
  };
  const blur = (field: keyof Errors) => () => {
    const { next } = validate();
    setErrors(old => ({ ...old, [field]: next[field] }));
  };

  const submit = async () => {
    if (status === "submitting") return;
    const { t, next } = validate();
    setErrors(next);

    const firstBad = (["name", "email", "message"] as const).find((k) => next[k]);
    if (firstBad) {
      requestAnimationFrame(() => document.getElementById(IDS[firstBad])?.focus());
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...t, subject: "Portfolio contact form", company }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(typeof data.error === "string" ? data.error : "");
        throw new Error("Request failed");
      }
      setSent({ name: t.name, email: t.email });
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const invalid = (k: keyof Errors) => ({
    required: true,
    onBlur: blur(k),
    readOnly: status === "submitting",
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": [k === "message" && "message-hint", errors[k] && IDS[k] + "-error"].filter(Boolean).join(" ") || undefined,
  });

  if (status === "success") {
    return (
      <div className="form-done" role="status">
        <p className="form-title" tabIndex={-1} ref={doneTitle}>
          <span className="t-success-check" data-state="in" aria-hidden="true"><Check size={20} strokeWidth={2.5} /></span>
          Message sent
        </p>
        <p>Thanks{sent.name && <>, {sent.name.split(/\s+/)[0]}</>}. I usually reply within 24 hours, to {sent.email}.</p>
        <p className="form-next">
          While you wait: <a className="link" href={CV_PDF} download={CV_PDF_NAME}>download my CV</a> or{" "}
          <a className="link" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>.
        </p>
        <button type="button" className="text-btn" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      aria-labelledby="form-title"
    >
      <h3 id="form-title" className="form-title">Send a message</h3>
      <Field id={IDS.name} label="Name" error={errors.name}>
        <input id={IDS.name} name="name" autoComplete="name" maxLength={100} value={values.name} onChange={set("name")} {...invalid("name")} />
      </Field>
      <Field id={IDS.email} label="Email" error={errors.email}>
        <input
          id={IDS.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          maxLength={200}
          value={values.email}
          onChange={set("email")}
          {...invalid("email")}
        />
      </Field>
      <Field id={IDS.message} label="Message" error={errors.message}>
        <p id="message-hint">Tell me about the role, team and timeline.</p>
        <textarea
          id={IDS.message}
          name="message"
          rows={4}
          maxLength={5000}
          value={values.message}
          onChange={set("message")}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              void submit();
            }
          }}
          {...invalid("message")}
        />
      </Field>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>

      <p aria-live="polite" className="form-status">
        {status === "error" && <>{serverError || "The message didn’t send."} Try again or email <a className="link" href={"mailto:" + profile.email}>{profile.email}</a>.</>}
      </p>

      <div className="form-actions">
        {/* Button loading, from Transitions.dev: the label holds the width, a spinner fades in over it. */}
        <button
          type="submit"
          className="btn btn-primary t-loading-btn"
          data-state={status === "submitting" ? "loading" : "idle"}
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
        >
          <span className="t-loading-btn-label"><Send size={16} aria-hidden />Send message</span>
          <span className="t-loading-btn-icon t-loading-btn-spin" aria-hidden="true"><Loader2 size={16} /></span>
        </button>
        <span className="sr-only" role="status">{status === "submitting" ? "Sending your message" : ""}</span>
      </div>
    </form>
  );
}

