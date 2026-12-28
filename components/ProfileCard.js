"use client";

import { useState } from "react";
import AvatarUpload from "./AvatarUpload";
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function ProfileCard({ profile }) {
  const [form, setForm] = useState({
    phone: profile.phone ?? "",
    city: profile.city ?? "",
    blood_group: profile.blood_group ?? "",
    is_available: profile.is_available,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function save(updated) {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save");
      setMessage("Saved");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function toggleAvailability() {
    const updated = { ...form, is_available: !form.is_available };
    setForm(updated);
    save(updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.phone && !/^[0-9+\-\s]{10,15}$/.test(form.phone)) {
      setError("Enter a valid phone number");
      return;
    }
    save(form);
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border px-4 py-2 outline-none focus:border-brand-text";

  return (
    <div className="rounded-xl bg-surface p-6 shadow">
            <AvatarUpload initialUrl={profile.avatar_url} name={profile.name} />
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">My Profile</h2>
          <p className="text-sm text-muted">
            {form.is_available
              ? "You are visible as an available donor."
              : "You are marked as not available."}
          </p>
        </div>
        <button
          type="button"
          onClick={toggleAvailability}
          disabled={saving}
          className={`rounded-full px-4 py-2 text-sm font-semibold text-white disabled:opacity-60 ${
            form.is_available ? "bg-green-600" : "bg-gray-400"
          }`}
        >
          {form.is_available ? "Available" : "Not available"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="font-medium">City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className={inputStyle}
            />
          </div>
          <div>
            <label className="font-medium">Blood group</label>
            <select
              name="blood_group"
              value={form.blood_group}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Not set</option>
              {bloodGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="font-medium">Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="03xx xxxxxxx"
            className={inputStyle}
          />
        </div>

        {error && <p className="rounded-lg bg-brand-50 p-3 text-brand-text">{error}</p>}
        {message && <p className="text-sm font-semibold text-green-700">{message}</p>}

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-brand-600 px-5 py-2 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}