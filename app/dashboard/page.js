import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProfileCard from "@/components/ProfileCard";
import MyRequests from "@/components/MyRequests";
import { requireRole } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export default async function DashboardPage() {
  const session = await requireRole(["user"]);

  const { data: profile } = await supabaseAdmin
    .from("users")
    .select("name, city, blood_group, phone, is_available, avatar_url")    .eq("id", session.id)
    .single();

  const { data: requests } = await supabaseAdmin
    .from("blood_requests")
    .select("*")
    .eq("requester_id", session.id)
    .order("created_at", { ascending: false });

  return (
    <div>
      <PageHeader
        title="My Dashboard"
        subtitle={`Welcome, ${session.name}. Manage your profile and requests here.`}
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        <ProfileCard profile={profile} />

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">My Requests</h2>
            <Link
              href="/requests/new"
              className="rounded-lg bg-brand-600 px-5 py-2 font-semibold text-white hover:bg-brand-700"
            >
              + Post a Request
            </Link>
          </div>
          <MyRequests
            initialRequests={requests ?? []}
            user={{ id: session.id, role: session.role }}
          />
        </section>
      </div>
    </div>
  );
}