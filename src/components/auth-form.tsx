"use client";
import { useState, type FormEvent } from "react";
import { createAuthClient } from "better-auth/react";
import { Button, Card, Input } from "@/components/ui";

const client = createAuthClient();

export function AuthForm({ providers }: { providers: ("google" | "github")[] }) {
  const [register, setRegister] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const res = register
      ? await client.signUp.email({ name: f.name, email: f.email, password: f.password })
      : await client.signIn.email({ email: f.email, password: f.password });
    setLoading(false);
    if (res.error) setError(res.error.message ?? "Gagal masuk");
    else window.location.assign("/dashboard");
  }

  return (
    <Card className="mx-auto max-w-sm">
      <form onSubmit={submit} className="grid gap-3">
        {register && <Input label="Nama" name="name" required />}
        <Input label="Email" name="email" type="email" required />
        <Input label="Password" name="password" type="password" minLength={8} required />
        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
        <Button loading={loading}>{register ? "Daftar" : "Masuk"}</Button>
        {providers.map((p) => (
          <Button
            key={p}
            type="button"
            variant="outline"
            onClick={() => client.signIn.social({ provider: p, callbackURL: "/dashboard" })}
          >
            Masuk dengan {p === "google" ? "Google" : "GitHub"}
          </Button>
        ))}
        <button type="button" className="text-sm text-primary" onClick={() => setRegister(!register)}>
          {register ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}
        </button>
      </form>
    </Card>
  );
}
