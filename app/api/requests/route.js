import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("blood_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request) {
  const body = await request.json();
  const { patient_name, blood_group, units, city, hospital, urgency } = body;

  if (!patient_name || !blood_group || !units || !city) {
    return NextResponse.json(
      { error: "Please fill all required fields" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("blood_requests")
    .insert([
      {
        patient_name,
        blood_group,
        units: Number(units),
        city,
        hospital,
        urgency,
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}