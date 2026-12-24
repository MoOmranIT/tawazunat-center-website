"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm({ emailRequired, configured }: { emailRequired: boolean; configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || pending) return;
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-tawazunat-admin": "1",
      },
      body: JSON.stringify({
        email: String(form.get("email") ?? ""),
        password: String(form.get("password") ?? ""),
      }),
    });
    setPending(false);
    if (response.status === 503) {
      setError("تسجيل الدخول غير متاح حالياً.");
      return;
    }
    if (!response.ok) {
      setError("تعذر تسجيل الدخول.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <form className="admin-login-form" onSubmit={onSubmit}>
      {emailRequired ? (
        <label>
          البريد الإلكتروني
          <input name="email" type="email" autoComplete="username" required disabled={!configured} />
        </label>
      ) : null}
      <label>
        كلمة المرور
        <input name="password" type="password" autoComplete="current-password" required disabled={!configured} />
      </label>
      {error ? <p className="admin-login-error" role="alert">{error}</p> : null}
      <button className="btn" type="submit" disabled={!configured || pending}>
        {pending ? "جارٍ الدخول" : "دخول"}
      </button>
    </form>
  );
}
