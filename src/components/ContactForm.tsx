"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface StatusState {
  type: "success" | "error" | "fallback" | null;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<StatusState>({
    type: null,
    message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: null, message: "" });

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSending(false);
      setStatus({
        type: "fallback",
        message: `Direct form transport is not configured in this environment. Please email ${profile.email} directly using the button below.`,
      });
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        publicKey,
      );
      setStatus({
        type: "success",
        message: "Message sent. I will reply as soon as possible.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      const errorMessage =
        err &&
        typeof err === "object" &&
        "text" in err &&
        typeof (err as { text: unknown }).text === "string"
          ? (err as { text: string }).text
          : `Failed to send via form. You can reach me directly at ${profile.email}.`;
      setStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || "Visitor"}`,
  )}&body=${encodeURIComponent(form.message)}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-xs font-medium text-ink"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="h-11 w-full border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-xs font-medium text-ink"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="h-11 w-full border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-medium text-ink"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          placeholder="Share context on the role, mobile architecture project, or collaboration..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full resize-y border border-hairline bg-canvas p-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex h-11 w-full items-center justify-center gap-2 bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-ink disabled:opacity-60 cursor-pointer"
      >
        <Send className="h-4 w-4" strokeWidth={1.7} />
        <span>{sending ? "Sending message..." : "Send Message"}</span>
      </button>

      {status.type && (
        <div
          role="status"
          className={`space-y-3 border p-4 text-sm ${
            status.type === "success"
              ? "border-live/30 bg-live-bg text-live"
              : "border-wip/30 bg-wip-bg text-ink"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {status.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-wip" />
            )}
            <p>{status.message}</p>
          </div>
          {status.type !== "success" && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Email Client ({profile.email})</span>
            </a>
          )}
        </div>
      )}
    </form>
  );
}
