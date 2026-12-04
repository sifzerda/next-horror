"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setToken } from "@/hooks/useAuth";

const inputClass = "border p-2 rounded text-black placeholder-gray-400";

export default function AuthForm({ signup = false }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const title = signup ? "Signup" : "Login";

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const body = { email: fields.get("email"), password: fields.get("password") };
    if (signup) body.username = fields.get("username");
    setPending(true);
    setMessage("");

    try {
      const response = await fetch(signup ? "/api/signup" : "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      if (!response.ok || !data.token) throw new Error(data.error || data.message || `${title} failed.`);
      setToken(data.token);
      router.push("/");
    } catch (error) {
      setMessage(error.message || `${title} failed. Please try again.`);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">{title}</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm">
        {signup && <input name="username" type="text" aria-label="Username" placeholder="Username" autoComplete="username" className={inputClass} required disabled={pending} />}
        <input name="email" type="email" aria-label="Email" placeholder="Email" autoComplete="email" className={inputClass} required disabled={pending} />
        <input name="password" type="password" aria-label="Password" placeholder="Password" autoComplete={signup ? "new-password" : "current-password"} className={inputClass} required disabled={pending} />
        <button type="submit" disabled={pending} className={`bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 ${signup ? "" : "hover:bg-blue-700"}`}>
          {pending ? (signup ? "Signing up..." : "Logging in...") : (signup ? "Sign Up" : "Login")}
        </button>
        {!signup && message && <p role="alert" className="mt-4 text-sm text-red-600">{message}</p>}
      </form>
      {signup && message && <p role="alert" className="mt-4 text-red-500">{message}</p>}
    </>
  );
}
