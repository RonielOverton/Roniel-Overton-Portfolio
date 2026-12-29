"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const FAILED = "Your message could not be sent.";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setError(body.error || FAILED);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError(FAILED);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="font-medium">
        Name
        <input className="field" name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label className="font-medium">
        Email
        <input className="field" name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="font-medium sm:col-span-2">
        Subject <span className="font-normal text-muted">(optional)</span>
        <input className="field" name="subject" maxLength={150} />
      </label>
      <label className="font-medium sm:col-span-2">
        Message
        <textarea className="field" name="message" rows={6} maxLength={5000} required />
      </label>
      {/* Hidden from people; bots that fill it in are ignored */}
      <input className="hidden" name="leave_blank" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="sm:col-span-2">
        {/* aria-disabled keeps keyboard focus on the button while sending. */}
        <button className="btn btn-primary cursor-pointer aria-disabled:opacity-60" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <div role="status" className="mt-4 min-h-6">
          {status === "sent" && <p className="font-medium">Thanks! Your message was sent.</p>}
          {status === "error" && (
            <p className="font-medium text-accent-ink">
              {error} You can also email me at{" "}
              <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
