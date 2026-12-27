import PageHeader from "@/components/PageHeader";
import { requireRole } from "@/lib/auth";

export default async function WorkerPage() {
  const session = await requireRole(["worker"]);

  return (
    <div>
      <PageHeader
        title="Hospital Dashboard"
        subtitle={`Welcome, ${session.name}. Verify and manage blood requests.`}
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p>Requests to verify will appear here.</p>
      </div>
    </div>
  );
}