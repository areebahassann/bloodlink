"use client";

import { useState } from "react";
import Link from "next/link";

export default function StaffRequestList({ initialRequests }) {
  const [requests, setRequests] = useState(initialRequests);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  async function changeStatus(id, status) {
    setError("");
    try {
      const res = await fetch(`/api/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update status");
      setRequests(requests.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch (err) {
      setError(err.message);
    }
  }

  const shown = requests.filter((r) => filter === "" || r.status === filter);

  const statusColor = {
    open: "bg-yellow-100 text-yellow-800",
    verified: "bg-blue-100 text-blue-800",
    fulfilled: "bg-green-100 text-green-800",
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-gray-600">{shown.length} request(s)</p>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border px-4 py-2 outline-none focus:border-brand-600"
        >
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="verified">Verified</option>
          <option value="fulfilled">Fulfilled</option>
        </select>
      </div>

      {error && <p className="mb-4 rounded-lg bg-brand-50 p-3 text-brand-700">{error}</p>}

      {shown.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No requests found.</p>
      ) : (
        <div className="space-y-3">
          {shown.map((r) => (
            <div
              key={r.id}
              className="flex flex-col gap-3 rounded-xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-brand-600 px-2 py-1 text-sm font-bold text-white">
                    {r.blood_group}
                  </span>
                  <h3 className="font-semibold">{r.patient_name}</h3>
                  {r.urgency === "urgent" && (
                    <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700">
                      Urgent
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  {r.hospital}, {r.city} · {r.units} unit(s)
                </p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${
                    statusColor[r.status] || ""
                  }`}
                >
                  {r.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 text-sm">
                <Link
                  href={`/requests/${r.id}`}
                  className="rounded border px-3 py-1 font-semibold hover:bg-gray-50"
                >
                  View
                </Link>
                {r.status === "open" && (
                  <button
                    onClick={() => changeStatus(r.id, "verified")}
                    className="rounded bg-blue-600 px-3 py-1 font-semibold text-white hover:bg-blue-700"
                  >
                    Verify
                  </button>
                )}
                {r.status !== "fulfilled" && (
                  <button
                    onClick={() => changeStatus(r.id, "fulfilled")}
                    className="rounded bg-green-600 px-3 py-1 font-semibold text-white hover:bg-green-700"
                  >
                    Mark fulfilled
                  </button>
                )}
                {r.status === "fulfilled" && (
                  <button
                    onClick={() => changeStatus(r.id, "open")}
                    className="rounded border border-brand-600 px-3 py-1 font-semibold text-brand-600 hover:bg-brand-50"
                  >
                    Reopen
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}