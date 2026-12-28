import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request) {
  const { name, email, message } = await request.json();

  if (
    !name ||
    name.trim().length < 3 ||
    !/^\S+@\S+\.\S+$/.test(email || "") ||
    !message ||
    message.trim().length < 10 ||
    message.length > 1000
  ) {
    return NextResponse.json(
      { error: "Please fill all fields correctly" },
      { status: 400 }
    );
  }

  const { error } = await supabaseAdmin
    .from("contact_messages")
    .insert([{ name: name.trim(), email: email.trim(), message: message.trim() }]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Message sent" }, { status: 201 });
}