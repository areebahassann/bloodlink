"use client";

import { useEffect, useState } from "react";
import RequestCard from "./RequestCard";

export default function RequestList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRequests() {
      try {
        const res = await fetch("/api/requests");
        if (!res.ok) throw new Error("Could not load requests");
        const data = await res.json();
        setRequests(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadRequests();
  }, []);

  if (loading) {
    return <p className="py-8 text-center text-gray-500">Loading requests...</p>;
  }

  if (error) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-center text-red-700">
        Something went wrong: {error}
      </p>
    );
  }

  if (requests.length === 0) {
    return <p className="py-8 text-center text-gray-500">No requests yet.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {requests.map((request) => (
        <RequestCard key={request.id} request={request} />
      ))}
    </div>
  );
}