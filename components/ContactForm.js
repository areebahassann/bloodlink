"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message");
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border bg-surface px-4 py-2 outline-none focus:border-brand-text";

  if (sent) {
    return (
      <div className="rounded-xl bg-surface p-8 text-center shadow">
        <h2 className="text-xl font-bold text-brand-text">Thank you!</h2>
        <p className="mt-2 text-muted">Your message has been sent. We will get back to you soon.</p>
        <button
          onClick={() => setSent(false)}
          className="mt-4 font-semibold text-brand-text hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-surface p-6 shadow">
      <div>
        <label className="font-medium">Your name *</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className={inputStyle}
        />
        {errors.name && <p className="mt-1 text-sm text-brand-text">{errors.name}</p>}
      </div>

      <div>
        <label className="font-medium">Email *</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className={inputStyle}
        />
        {errors.email && <p className="mt-1 text-sm text-brand-text">{errors.email}</p>}
      </div>

      <div>
        <label className="font-medium">Message *</label>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          className={inputStyle}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-brand-text">{errors.message}</p>
        )}
      </div>

      {serverError && (
        <p className="rounded-lg bg-brand-50 p-3 text-brand-text">{serverError}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}