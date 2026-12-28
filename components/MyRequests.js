"use client";

import { useState } from "react";
import RequestCard from "./RequestCard";

export default function MyRequests({ initialRequests, user }) {
  const [requests, setRequests] = useState(initialRequests);

  function handleDeleted(id) {
    setRequests(requests.filter((r) => r.id !== id));
  }

  if (requests.length === 0) {
    return <p className="py-6 text-gray-500">You have not posted any requests yet.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {requests.map((request) => (
        <RequestCard
          key={request.id}
          request={request}
          user={user}
          onDeleted={handleDeleted}
        />
      ))}
    </div>
  );
}