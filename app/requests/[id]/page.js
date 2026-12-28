import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export default async function RequestDetailPage({ params }) {
  const { id } = await params;

  const { data: request } = await supabase
    .from("blood_requests")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!request) notFound();

  const isUrgent = request.urgency === "urgent";

  return (
    <div>
      <PageHeader
        title={request.patient_name}
        subtitle={`Blood request in ${request.city}`}
      />
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-xl bg-white p-6 shadow">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-brand-600 px-4 py-2 text-2xl font-bold text-white">
              {request.blood_group}
            </span>
            {isUrgent && (
              <span className="rounded-full bg-brand-100 px-3 py-1 font-semibold text-brand-700">
                Urgent
              </span>
            )}
          </div>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-gray-500">Units needed</dt>
              <dd className="font-semibold">{request.units}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Status</dt>
              <dd className="font-semibold capitalize">{request.status}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Hospital</dt>
              <dd className="font-semibold">{request.hospital || "Not given"}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">City</dt>
              <dd className="font-semibold">{request.city}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Posted on</dt>
              <dd className="font-semibold">
                {new Date(request.created_at).toLocaleDateString("en-GB")}
              </dd>
            </div>
          </dl>
        </div>

        <Link
          href="/requests"
          className="mt-6 inline-block font-semibold text-brand-600 hover:underline"
        >
          ← Back to requests
        </Link>
      </div>
    </div>
  );
}