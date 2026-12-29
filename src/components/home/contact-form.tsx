"use client";
import type { FormEvent } from "react";
import { Button, Input } from "@/components/ui";
import { email } from "@/data/socials";

export function ContactForm() {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(f.get("subject")));
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={send} className="grid gap-3">
      <Input label="Name" name="name" required />
      <Input label="Subject" name="subject" required />
      <label className="grid gap-1 text-sm font-medium">
        Message
        <textarea name="message" rows={4} required className="rounded-lg border border-line bg-bg p-3 font-normal" />
      </label>
      <Button disabled={!email}>Open in email app</Button>
    </form>
  );
}
