import Link from "next/link";

export default function RequestCard({ request, user, onDeleted }) {
  const isUrgent = request.urgency === "urgent";
  const canManage =
    user &&
    (user.role === "admin" ||
      user.role === "worker" ||
      request.requester_id === user.id);

  async function handleDelete() {
    if (!confirm("Delete this request?")) return;
    const res = await fetch(`/api/requests/${request.id}`, { method: "DELETE" });
    if (res.ok) {
      onDeleted(request.id);
    } else {
      alert("Could not delete this request");
    }
  }

  return (
    <div className="rounded-xl border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{request.patient_name}</h3>
          <p className="text-sm text-muted">
            {request.hospital}, {request.city}
          </p>
        </div>
        <span className="rounded-lg bg-brand-600 px-3 py-1 text-lg font-bold text-white">
          {request.blood_group}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span>{request.units} unit(s) needed</span>
        {isUrgent && (
          <span className="rounded-full bg-brand-100 px-3 py-1 font-semibold text-brand-text">
            Urgent
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-muted">
        <span>
          Posted on {new Date(request.created_at).toLocaleDateString("en-GB")}
        </span>
        <span className="capitalize">Status: {request.status}</span>
      </div>

      <Link
        href={`/requests/${request.id}`}
        className="mt-3 inline-block text-sm font-semibold text-brand-text hover:underline"
      >
        View details →
      </Link>

      {canManage && (
        <div className="mt-4 flex gap-2 border-t pt-3 text-sm">
          <Link
            href={`/requests/${request.id}/edit`}
            className="rounded border border-brand-text px-3 py-1 font-semibold text-brand-text hover:bg-brand-50"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="rounded bg-brand-600 px-3 py-1 font-semibold text-white hover:bg-brand-700"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}