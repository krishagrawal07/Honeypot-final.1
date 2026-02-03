"use client";

import { useState } from "react";

export default function LeadForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload.error || "Submission failed. Try again.");
      }

      const result = await response.json();
      setStatus("success");
      setMessage(`Request received. Reference: ${result.id}`);
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong. Please retry.");
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" placeholder="Your name" required />
        </label>
        <label className="field">
          <span>Work email</span>
          <input name="email" type="email" placeholder="you@company.com" required />
        </label>
        <label className="field">
          <span>Organization</span>
          <input name="organization" type="text" placeholder="Company or agency" />
        </label>
        <label className="field">
          <span>Monthly volume</span>
          <select name="volume" defaultValue="<1k">
            <option value="<1k">Under 1k</option>
            <option value="1k-10k">1k - 10k</option>
            <option value="10k-50k">10k - 50k</option>
            <option value="50k+">50k+</option>
          </select>
        </label>
      </div>
      <label className="field field--full">
        <span>Use case</span>
        <textarea name="message" rows="4" placeholder="Tell us about your scam vectors and goals." />
      </label>

      <div className="form-actions">
        <button className="btn btn--primary" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Submit request"}
        </button>
        <p className={`form-status form-status--${status}`} aria-live="polite">
          {message}
        </p>
      </div>
    </form>
  );
}
