export default function RequestCard({ request }) {
  const isUrgent = request.urgency === "urgent";

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{request.patient_name}</h3>
          <p className="text-sm text-gray-500">
            {request.hospital}, {request.city}
          </p>
        </div>
        <span className="rounded-lg bg-red-600 px-3 py-1 text-lg font-bold text-white">
          {request.blood_group}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span>{request.units} unit(s) needed</span>
        {isUrgent && (
          <span className="rounded-full bg-red-100 px-3 py-1 font-semibold text-red-700">
            Urgent
          </span>
        )}
      </div>

      <p className="mt-3 text-xs text-gray-400">
        Posted on {new Date(request.created_at).toLocaleDateString("en-GB")}
      </p>
    </div>
  );
}