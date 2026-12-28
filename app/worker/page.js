import PageHeader from "@/components/PageHeader";
import StaffRequestList from "@/components/StaffRequestList";
import { requireRole } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export default async function WorkerPage() {
  const session = await requireRole(["worker"]);

  const { data: requests } = await supabaseAdmin
    .from("blood_requests")
    .select("*")
    .order("urgency", { ascending: false })
    .order("created_at", { ascending: false });

  return (
    <div>
      <PageHeader
        title="Hospital Dashboard"
        subtitle={`Welcome, ${session.name}. Verify and manage blood requests.`}
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <StaffRequestList initialRequests={requests ?? []} />
      </div>
    </div>
  );
}