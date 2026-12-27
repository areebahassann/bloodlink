import PageHeader from "@/components/PageHeader";
import { requireRole } from "@/lib/auth";

export default async function AdminPage() {
  const session = await requireRole(["admin"]);

  return (
    <div>
      <PageHeader
        title="Admin Panel"
        subtitle={`Welcome, ${session.name}. Manage users and requests.`}
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p>Users and stats will appear here.</p>
      </div>
    </div>
  );
}