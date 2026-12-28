import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getSession } from "@/lib/auth";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please login first" }, { status: 401 });
  }

  const { data, error } = await supabaseAdmin
    .from("users")
    .select("name, city, blood_group, phone, is_available")
    .eq("id", session.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function PUT(request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please login first" }, { status: 401 });
  }

  const { phone, city, blood_group, is_available } = await request.json();

  if (blood_group && !bloodGroups.includes(blood_group)) {
    return NextResponse.json({ error: "Invalid blood group" }, { status: 400 });
  }
  if (phone && !/^[0-9+\-\s]{10,15}$/.test(phone)) {
    return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("users")
    .update({
      phone: phone || null,
      city: city || null,
      blood_group: blood_group || null,
      is_available: Boolean(is_available),
    })
    .eq("id", session.id)
    .select("name, city, blood_group, phone, is_available")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}