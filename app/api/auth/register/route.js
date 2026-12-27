import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { createToken } from "@/lib/auth";

export async function POST(request) {
  const { name, email, password, city, blood_group, phone } = await request.json();
  if (!name || !email || !password || password.length < 6) {
    return NextResponse.json(
      { error: "Name, email and a password of at least 6 characters are required" },
      { status: 400 }
    );
  }

  const cleanEmail = email.toLowerCase();

  const { data: existing } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("email", cleanEmail)
    .maybeSingle();

  if (existing) {
    return NextResponse.json(
      { error: "This email is already registered" },
      { status: 409 }
    );
  }

  const password_hash = await bcrypt.hash(password, 10);

  const { data: user, error } = await supabaseAdmin
    .from("users")
    .insert([{ name, email: cleanEmail, password_hash, city, blood_group, phone }])
        .select("id, name, role")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const token = await createToken(user);
  const response = NextResponse.json(user, { status: 201 });
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}