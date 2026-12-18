"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";

const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || "";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const isEndpointConfigured = FORMSPREE_ENDPOINT.startsWith("https://");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot spam check
    if (form.company.trim().length > 0) {
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (message.length < 15) {
      setStatus("error");
      setFeedback("Please write a brief message (at least 15 characters).");
      return;
    }

    if (!isEndpointConfigured) {
      const mailtoSubject = encodeURIComponent(
        subject || `Portfolio Inquiry from ${name}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nReply-To: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus("idle");
      setFeedback(
        "Direct form endpoint is not yet configured on this preview — opening your default email client instead."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject: subject || "14K Portfolio Inquiry",
          message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Delivery failed (${response.status})`);
      }

      setStatus("success");
      setFeedback(
        "Thank you. Your message has been delivered to Akbar Dwi Kurniawan."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        `Unable to deliver automatically right now. Please email ${PROFILE.email} directly.`
      );
    }
  };

  return (
    <div className="rounded-lg border border-border-subtle bg-bg-elevated p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-text-primary">
            Send a Message
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {isEndpointConfigured
              ? "Messages are delivered via Formspree directly to my inbox."
              : "Formspree endpoint is pending owner configuration — submitting opens a pre-filled email draft."}
          </p>
        </div>

        <span
          className={`inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider ${
            isEndpointConfigured
              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              : "bg-bg-surface text-accent-gold-text border border-border-subtle"
          }`}
        >
          {isEndpointConfigured ? "Formspree Ready" : "Email Fallback Mode"}
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot field hidden from users and screen readers */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-mono uppercase tracking-wider text-text-secondary"
            >
              Your Name <span className="text-accent-primary">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Nadia Pratama"
              className="mt-2 w-full rounded-md border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-mono uppercase tracking-wider text-text-secondary"
            >
              Email Address <span className="text-accent-primary">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={150}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="mt-2 w-full rounded-md border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-mono uppercase tracking-wider text-text-secondary"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength={160}
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Role opportunity, collaboration, or technical question"
            className="mt-2 w-full rounded-md border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-mono uppercase tracking-wider text-text-secondary"
          >
            Message <span className="text-accent-primary">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={3000}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share context about your team, project, or inquiry..."
            className="mt-2 w-full rounded-md border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
          />
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-md border p-3.5 text-sm ${
              status === "success"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                : status === "error"
                ? "border-red-500/40 bg-red-500/10 text-red-800 dark:text-red-200"
                : "border-border-strong bg-bg-surface text-text-primary"
            }`}
          >
            {status === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{feedback}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-md bg-accent-cta-bg px-5 py-2.5 text-sm font-medium text-accent-cta-fg hover:bg-accent-primary-hover disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isEndpointConfigured ? (
              <Send className="h-4 w-4" />
            ) : (
              <Mail className="h-4 w-4" />
            )}
            <span>
              {status === "submitting"
                ? "Sending..."
                : isEndpointConfigured
                ? "Send Message"
                : "Compose via Email Client"}
            </span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="text-xs font-mono text-text-secondary hover:text-accent-primary underline underline-offset-4"
          >
            Or email {PROFILE.email} directly
          </a>
        </div>
      </form>
    </div>
  );
}
