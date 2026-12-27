import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { requireRole } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await requireRole(["user"]);

  return (
    <div>
      <PageHeader
        title="My Dashboard"
        subtitle={`Welcome, ${session.name}. Manage your blood requests here.`}
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="mb-4">Your requests will appear here.</p>
        <Link
          href="/requests/new"
          className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
        >
          + Post a Request
        </Link>
      </div>
    </div>
  );
}