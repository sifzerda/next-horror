"use client";

import { useEffect, useState } from "react";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    async function load() {
      try {
        const response = await fetch("/api/comments", { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Unable to load comments.");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid comments response.");
        if (!controller.signal.aborted) setComments(current => [...new Map([...data, ...current].map(comment => [comment.id, comment])).values()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } catch {
        if (!controller.signal.aborted) setError("Unable to load comments. Please try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  function addComment(comment) {
    setComments(current => [comment, ...current.filter(item => item.id !== comment.id)]);
  }

  return (
    <div data-pagefind-ignore className="comments-panel">
      <CommentForm onCreated={addComment} />
      {loading && <p role="status">Loading comments...</p>}
      {error && <div role="alert" className="comment-notice">{error} <button className="secondary-button" type="button" onClick={() => setAttempt(value => value + 1)}>Retry</button></div>}
      {(!loading && !error || comments.length > 0) && <CommentList comments={comments} />}
    </div>
  );
}
