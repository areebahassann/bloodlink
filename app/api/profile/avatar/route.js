import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getSession } from "@/lib/auth";

const allowed = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const maxSize = 2 * 1024 * 1024;

export async function POST(request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please login first" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "Please choose an image" }, { status: 400 });
  }

  const ext = allowed[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: "Only JPG, PNG or WEBP images are allowed" },
      { status: 400 }
    );
  }
  if (file.size > maxSize) {
    return NextResponse.json(
      { error: "Image must be smaller than 2 MB" },
      { status: 400 }
    );
  }

  const path = `${session.id}-${Date.now()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabaseAdmin.storage
    .from("avatars")
    .upload(path, buffer, { contentType: file.type });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data: urlData } = supabaseAdmin.storage.from("avatars").getPublicUrl(path);
  const avatar_url = urlData.publicUrl;

  const { error } = await supabaseAdmin
    .from("users")
    .update({ avatar_url })
    .eq("id", session.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ avatar_url });
}