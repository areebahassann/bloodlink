"use client";

import { useEffect, useState } from "react";
import DonorCard from "./DonorCard";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function DonorList({ initialGroup }) {
  const [donors, setDonors] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState(initialGroup || "");

  useEffect(() => {
    async function loadDonors() {
      try {
        const res = await fetch("/api/donors");
        if (!res.ok) throw new Error("Could not load donors");
        const data = await res.json();
        setDonors(data.donors);
        setLoggedIn(data.loggedIn);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadDonors();
  }, []);

  const filtered = donors.filter((d) => {
    const text = search.toLowerCase();
    const matchesSearch =
      (d.city || "").toLowerCase().includes(text) ||
      d.name.toLowerCase().includes(text);
    const matchesGroup = group === "" || d.blood_group === group;
    return matchesSearch && matchesGroup;
  });

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading donors...</p>;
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
          placeholder="Search by city or name"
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
        <p className="py-8 text-center text-gray-500">No donors found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((donor) => (
            <DonorCard key={donor.id} donor={donor} loggedIn={loggedIn} />
          ))}
        </div>
      )}
    </div>
  );
}