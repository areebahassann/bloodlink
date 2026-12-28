"use client";

import { useEffect, useState } from "react";
import RequestCard from "./RequestCard";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function RequestList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadRequests() {
      try {
        const res = await fetch("/api/requests");
        if (!res.ok) throw new Error("Could not load requests");
        const data = await res.json();
        setRequests(data);

        const meRes = await fetch("/api/auth/me");
        const me = await meRes.json();
        setUser(me.user);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadRequests();
  }, []);

  function handleDeleted(id) {
    setRequests(requests.filter((r) => r.id !== id));
  }

  const filtered = requests.filter((r) => {
    const text = search.toLowerCase();
    const matchesSearch =
      r.city.toLowerCase().includes(text) ||
      r.patient_name.toLowerCase().includes(text) ||
      (r.hospital || "").toLowerCase().includes(text);
    const matchesGroup = group === "" || r.blood_group === group;
    return matchesSearch && matchesGroup;
  });

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading requests...</p>;
  }

  if (error) {
    return (
      <p className="rounded-lg bg-brand-50 p-4 text-center text-brand-700">
        Something went wrong: {error}
      </p>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by city, hospital or patient name"
          className="flex-1 rounded-lg border px-4 py-2 outline-none focus:border-brand-600"
        />
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="rounded-lg border px-4 py-2 outline-none focus:border-brand-600"
        >
          <option value="">All blood groups</option>
          {bloodGroups.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No requests found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              user={user}
              onDeleted={handleDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
}