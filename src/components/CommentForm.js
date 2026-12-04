"use client";

import { useState } from "react";
import useAuth, { getToken, setToken } from "@/hooks/useAuth";

export default function CommentForm({ onCreated }) {
  const token = useAuth();
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending || !token || !content.trim()) return;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content: content.trim() })
      });
      if (response.status === 401) {
        if (getToken() === token) setToken(null);
        throw new Error("Your session has expired. Please log in again.");
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Submission failed.");
      onCreated(data);
      setContent("");
      setMessage("Comment submitted!");
    } catch (error) {
      setMessage(error.message || "Submission failed. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (!token) return <div className="bg-minty text-black px-4 py-2 rounded"><p>Please log in to leave a comment.</p>{message && <p role="status">{message}</p>}</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea className="w-full border border-gray-300 p-2 rounded text-black" value={content} onChange={event => setContent(event.target.value)} placeholder="Write your comment..." maxLength={10000} required disabled={pending} />
      <button type="submit" disabled={pending || !content.trim()} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">{pending ? "Submitting..." : "Submit"}</button>
      {message && <p role="status" className="text-sm mt-2">{message}</p>}
    </form>
  );
}
