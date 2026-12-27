import { notFound, redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import RequestForm from "@/components/RequestForm";
import { supabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export default async function EditRequestPage({ params }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect("/login");

  const { data: existing } = await supabase
    .from("blood_requests")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!existing) notFound();

  const isStaff = session.role === "admin" || session.role === "worker";
  if (!isStaff && existing.requester_id !== session.id) redirect("/requests");

  return (
    <div>
      <PageHeader
        title="Edit Request"
        subtitle="Update the details of this blood request."
      />
      <div className="mx-auto max-w-2xl px-4 py-8">
        <RequestForm existing={existing} canSetStatus={isStaff} />
      </div>
    </div>
  );
}