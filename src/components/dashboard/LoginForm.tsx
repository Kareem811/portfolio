"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputCls } from "./fields";

export function LoginForm() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (res.ok) {
        router.refresh();
      } else {
        setError("Incorrect password.");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="card w-full max-w-sm p-8 text-center">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-strong text-2xl">
          🔐
        </div>
        <h1 className="text-xl font-bold">Dashboard access</h1>
        <p className="mt-1 text-sm text-muted">This area is private. Enter your password.</p>
        <input
          type="password"
          value={pw}
          autoFocus
          placeholder="Password"
          onChange={(e) => {
            setPw(e.target.value);
            setError("");
          }}
          className={`${inputCls} mt-5`}
        />
        {error ? <p className="mt-2 text-sm text-red-500">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-xl bg-gradient-to-br from-accent to-accent-strong px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {loading ? "Checking…" : "Enter"}
        </button>
        <p className="mt-4 text-xs text-muted">
          The password is verified on the server and never shipped to the browser.
        </p>
      </form>
    </div>
  );
}
