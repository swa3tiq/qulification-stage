"use server";

import { z } from "zod";
import { randomUUID } from "crypto";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { auth } from "@clerk/nextjs/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let sharp: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  sharp = require("sharp");
} catch (e) {
  sharp = null;
}

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_MIMES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

const uploadSchema = z.object({
  fileName: z.string().min(1),
  mimeType: z.string(),
  size: z.number().max(MAX_FILE_SIZE),
});

export default async function uploadTeamAvatarAction(formData: FormData) {
  // extract file
  const file = formData.get("avatar") as File | null;
  const supabase = await createServerSupabaseClient();
  const { userId } = await auth();

  if (!userId) return { success: false, error: "user not authenticated" };
  if (!file) return { success: false, error: "no_file" };

  // Basic client-supplied metadata validation
  const parsed = uploadSchema.safeParse({
    fileName: file.name,
    mimeType: file.type,
    size: file.size,
  });

  if (!parsed.success)
    return {
      success: false,
      error: "invalid_metadata",
      details: parsed.error.message,
    };

  if (!ALLOWED_MIMES.includes(file.type)) {
    return { success: false, error: "forbidden_mime" };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { success: false, error: "file_too_large" };
  }

  // Read file into buffer
  const arrayBuffer = await file.arrayBuffer();
  let buffer = Buffer.from(arrayBuffer);

  // Optional server-side re-encode/resize using sharp (recommended)
  if (sharp) {
    try {
      // resize to max 800px width, keep aspect ratio, convert to webp for smaller size
      buffer = await sharp(buffer)
        .resize({ width: 800, withoutEnlargement: true })
        .toFormat("webp", { quality: 80 })
        .toBuffer();
    } catch (err) {
      // if sharp fails, fallback to original buffer
      console.warn("sharp failed, using original buffer", err);
    }
  }

  // generate safe filename
  const id = randomUUID();
  const filename = `${userId}/${id}.webp`;

  // Upload to Supabase Storage (private bucket recommended)
  const bucket = "teams"; // create this bucket in Supabase console, set public = false
  const { error: uploadErr } = await supabase.storage
    .from(bucket)
    .upload(filename, buffer, {
      contentType: "image/webp",
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadErr) {
    console.error("supabase upload error", uploadErr);
    return {
      success: false,
      error: "upload_failed",
      details: uploadErr.message,
    };
  }

  // create signed URL (expires in e.g., 1 hour)
  const { data, error: urlErr } = await supabase.storage
    .from(bucket)
    .createSignedUrl(filename, 60 * 24 * 60 * 60 * 30 * 2); // 1 hour

  if (urlErr || !data.signedUrl) {
    console.error("signed url error", urlErr);
    return { success: false, error: "signed_url_failed" };
  }

  // optionally: persist reference in your DB: user_id, path=filename, uploaded_at, etc.
  // await db.insertAvatar({ userId, path: filename, url: signedURL, ... })

  return {
    success: true,
    file: {
      path: filename,
      url: data.signedUrl,
      mimeType: "image/webp",
      size: buffer.length,
    },
  };
}
