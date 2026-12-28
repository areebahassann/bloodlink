"use client";

import { useState } from "react";
import Image from "next/image";

export default function AvatarUpload({ initialUrl, name }) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Only JPG, PNG or WEBP images are allowed");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Image must be smaller than 2 MB");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/profile/avatar", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setUrl(data.avatar_url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="mb-6 flex items-center gap-4">
      {url ? (
        <Image
          src={url}
          alt={name}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-100 text-3xl font-bold text-brand-text">
          {name.charAt(0).toUpperCase()}
        </div>
      )}

      <div>
        <label className="cursor-pointer rounded-lg border border-brand-text px-4 py-2 text-sm font-semibold text-brand-text hover:bg-brand-50">
          {uploading ? "Uploading..." : url ? "Change photo" : "Upload photo"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
        <p className="mt-2 text-xs text-muted">JPG, PNG or WEBP, max 2 MB</p>
        {error && <p className="mt-1 text-sm text-brand-text">{error}</p>}
      </div>
    </div>
  );
}