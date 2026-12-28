import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getSession } from "@/lib/auth";

async function checkAccess(id) {
  const session = await getSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: "Please login first" }, { status: 401 }),
    };
  }

  const { data: existing } = await supabaseAdmin
    .from("blood_requests")
    .select("id, requester_id")
    .eq("id", id)
    .maybeSingle();

  if (!existing) {
    return {
      error: NextResponse.json({ error: "Request not found" }, { status: 404 }),
    };
  }

  const isStaff = session.role === "admin" || session.role === "worker";
  const isOwner = existing.requester_id === session.id;

  if (!isStaff && !isOwner) {
    return {
      error: NextResponse.json(
        { error: "You are not allowed to do this" },
        { status: 403 }
      ),
    };
  }

  return { session, isStaff };
}

export async function GET(request, { params }) {
  const { id } = await params;

  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Request not found" }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const access = await checkAccess(id);
  if (access.error) return access.error;

  const body = await request.json();
  const { patient_name, blood_group, units, city, hospital, urgency, status } = body;

  if (!patient_name || !blood_group || !units || !city) {
    return NextResponse.json(
      { error: "Please fill all required fields" },
      { status: 400 }
    );
  }

  const updates = {
    patient_name,
    blood_group,
    units: Number(units),
    city,
    hospital,
    urgency,
  };

  if (access.isStaff && status) {
    updates.status = status;
  }

  const { data, error } = await supabaseAdmin
    .from("blood_requests")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const access = await checkAccess(id);
  if (access.error) return access.error;

  if (!access.isStaff) {
    return NextResponse.json(
      { error: "Only staff can change the status" },
      { status: 403 }
    );
  }

  const { status } = await request.json();
  if (!["open", "verified", "fulfilled"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("blood_requests")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const access = await checkAccess(id);
  if (access.error) return access.error;

  const { error } = await supabaseAdmin
    .from("blood_requests")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Deleted" });
}