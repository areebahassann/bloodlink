import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();

  const { data, error } = await supabaseAdmin
    .from("users")
    .select("id, name, city, blood_group, phone, is_available, avatar_url")    .not("blood_group", "is", null)
    .neq("blood_group", "")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const donors = data.map((d) => ({
    id: d.id,
    name: d.name,
    city: d.city,
    blood_group: d.blood_group,
    is_available: d.is_available,
        avatar_url: d.avatar_url,
    phone: session ? d.phone : null,
  }));

  return NextResponse.json({ loggedIn: Boolean(session), donors });
}