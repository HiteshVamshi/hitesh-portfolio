"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/constants";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`${siteConfig.apiBaseUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      setState("success");
      setMessage("Thanks, Hitesh will get back soon.");
      event.currentTarget.reset();
    } catch {
      setState("error");
      setMessage("The API may be waking up. You can still use the email link below.");
    }
  }

  return (
    <Card>
      <form onSubmit={onSubmit} className="grid gap-4">
        <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-text">
            Name
            <input required name="name" minLength={2} className="focus-ring h-11 rounded-xl border bg-background px-3 text-sm" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-text">
            Email
            <input required name="email" type="email" className="focus-ring h-11 rounded-xl border bg-background px-3 text-sm" />
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-text">
            Company
            <input name="company" className="focus-ring h-11 rounded-xl border bg-background px-3 text-sm" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-text">
            Role / Opportunity
            <input name="role" className="focus-ring h-11 rounded-xl border bg-background px-3 text-sm" />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-medium text-text">
          Message
          <textarea
            required
            name="message"
            minLength={20}
            rows={6}
            className="focus-ring resize-none rounded-xl border bg-background p-3 text-sm"
          />
        </label>
        <Button type="submit" disabled={state === "submitting"}>
          <Send className="h-4 w-4" />
          {state === "submitting" ? "Sending..." : "Send Message"}
        </Button>
        {message ? (
          <p className={state === "error" ? "text-sm text-warning" : "text-sm text-accent3"}>{message}</p>
        ) : null}
        <p className="text-sm text-muted">
          Fallback email:{" "}
          <a className="text-accent hover:underline" href={profile.links.email}>
            {profile.links.emailLabel}
          </a>
        </p>
      </form>
    </Card>
  );
}
