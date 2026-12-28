import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import AdminUserList from "@/components/AdminUserList";
import { requireRole } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export default async function AdminPage() {
  const session = await requireRole(["admin"]);

  const [users, totalUsers, totalRequests, openRequests, fulfilledRequests] =
    await Promise.all([
      supabaseAdmin
        .from("users")
        .select("id, name, email, role, city, blood_group, created_at")
        .order("created_at", { ascending: false }),
      supabaseAdmin.from("users").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("blood_requests").select("*", { count: "exact", head: true }),
      supabaseAdmin
        .from("blood_requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "open"),
      supabaseAdmin
        .from("blood_requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "fulfilled"),
    ]);

  return (
    <div>
      <PageHeader
        title="Admin Panel"
        subtitle={`Welcome, ${session.name}. Manage users and see site stats.`}
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard number={totalUsers.count ?? 0} label="Total users" />
          <StatCard number={totalRequests.count ?? 0} label="Total requests" />
          <StatCard number={openRequests.count ?? 0} label="Open requests" />
          <StatCard number={fulfilledRequests.count ?? 0} label="Fulfilled" />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Users</h2>
          <AdminUserList
            initialUsers={users.data ?? []}
            currentUserId={session.id}
          />
        </section>
      </div>
    </div>
  );
}