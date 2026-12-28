"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function RequestForm({ existing, canSetStatus }) {
  const router = useRouter();
  const [form, setForm] = useState({
    patient_name: existing?.patient_name ?? "",
    blood_group: existing?.blood_group ?? "",
    units: existing?.units ?? 1,
    city: existing?.city ?? "",
    hospital: existing?.hospital ?? "",
    urgency: existing?.urgency ?? "normal",
    status: existing?.status ?? "open",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.patient_name.trim().length < 3) {
      newErrors.patient_name = "Name must be at least 3 characters";
    }
    if (!form.blood_group) {
      newErrors.blood_group = "Please select a blood group";
    }
    if (Number(form.units) < 1 || Number(form.units) > 10) {
      newErrors.units = "Units must be between 1 and 10";
    }
    if (!form.city.trim()) {
      newErrors.city = "City is required";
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
      const url = existing ? `/api/requests/${existing.id}` : "/api/requests";
      const res = await fetch(url, {
        method: existing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save request");
      router.push("/requests");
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
      <div>
        <label className="font-medium">Patient name *</label>
        <input
          name="patient_name"
          value={form.patient_name}
          onChange={handleChange}
          className={inputStyle}
        />
        {errors.patient_name && (
          <p className="mt-1 text-sm text-brand-text">{errors.patient_name}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="font-medium">Blood group *</label>
          <select
            name="blood_group"
            value={form.blood_group}
            onChange={handleChange}
            className={inputStyle}
          >
            <option value="">Select</option>
            {bloodGroups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.blood_group && (
            <p className="mt-1 text-sm text-brand-text">{errors.blood_group}</p>
          )}
        </div>

        <div>
          <label className="font-medium">Units needed *</label>
          <input
            type="number"
            name="units"
            value={form.units}
            onChange={handleChange}
            className={inputStyle}
          />
          {errors.units && (
            <p className="mt-1 text-sm text-brand-text">{errors.units}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="font-medium">City *</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            className={inputStyle}
          />
          {errors.city && (
            <p className="mt-1 text-sm text-brand-text">{errors.city}</p>
          )}
        </div>

        <div>
          <label className="font-medium">Hospital</label>
          <input
            name="hospital"
            value={form.hospital}
            onChange={handleChange}
            className={inputStyle}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="font-medium">Urgency</label>
          <select
            name="urgency"
            value={form.urgency}
            onChange={handleChange}
            className={inputStyle}
          >
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        {canSetStatus && (
          <div>
            <label className="font-medium">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="open">Open</option>
              <option value="verified">Verified</option>
              <option value="fulfilled">Fulfilled</option>
            </select>
          </div>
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
        {submitting ? "Saving..." : existing ? "Save Changes" : "Post Request"}
      </button>
    </form>
  );
}