"use client";

import { useMemo, useState } from "react";

export function ContactForm({
  email,
  partnership,
  labels,
}: {
  email: string;
  partnership: boolean;
  labels: {
    name: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    partnershipSubject: string;
  };
}) {
  const [sent, setSent] = useState(false);
  const defaultSubject = partnership ? labels.partnershipSubject : "";
  const action = useMemo(() => `mailto:${email}`, [email]);

  return (
    <form
      className="contact-form"
      action={action}
      method="get"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const subject = String(data.get("subject") || labels.subject);
        const body = `${labels.name}: ${data.get("name")}\n${labels.email}: ${data.get("email")}\n\n${data.get("message")}`;
        window.location.href = `${action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <label>{labels.name}<input name="name" required autoComplete="name" /></label>
      <label>{labels.email}<input name="email" dir="ltr" type="email" required autoComplete="email" /></label>
      <label>{labels.subject}<input name="subject" required defaultValue={defaultSubject} /></label>
      <label>{labels.message}<textarea name="message" required rows={5} /></label>
      <button className="btn" type="submit">{labels.send}</button>
      {sent ? <p className="note">يُفتح برنامج البريد لإرسال الرسالة إلى {email}.</p> : null}
    </form>
  );
}
