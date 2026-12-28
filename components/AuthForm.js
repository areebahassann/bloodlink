"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    city: "",
    blood_group: "",
        phone: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (isRegister && form.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (isRegister && !form.city.trim()) {
      newErrors.city = "City is required";
    }
        if (isRegister && form.phone && !/^[0-9+\-\s]{10,15}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number";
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
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      router.push("/");
      router.refresh();
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border px-4 py-2 outline-none focus:border-brand-text";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-surface p-6 shadow">
      {isRegister && (
        <div>
          <label className="font-medium">Full name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputStyle}
          />
          {errors.name && <p className="mt-1 text-sm text-brand-text">{errors.name}</p>}
        </div>
      )}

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
        <label className="font-medium">Password *</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className={inputStyle}
        />
        {errors.password && (
          <p className="mt-1 text-sm text-brand-text">{errors.password}</p>
        )}
      </div>

      {isRegister && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="font-medium">City *</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className={inputStyle}
            />
            {errors.city && <p className="mt-1 text-sm text-brand-text">{errors.city}</p>}
          </div>
          <div>
            <label className="font-medium">Blood group</label>
            <select
              name="blood_group"
              value={form.blood_group}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Not sure / skip</option>
              {bloodGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
      {isRegister && (
        <div>
          <label className="font-medium">Phone (optional)</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="03xx xxxxxxx"
            className={inputStyle}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-brand-text">{errors.phone}</p>
          )}
        </div>
      )}
      {serverError && (
        <p className="rounded-lg bg-brand-50 p-3 text-brand-text">{serverError}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {submitting ? "Please wait..." : isRegister ? "Create Account" : "Login"}
      </button>

      <p className="text-center text-sm text-muted">
        {isRegister ? "Already have an account? " : "New here? "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-brand-text"
        >
          {isRegister ? "Login" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}