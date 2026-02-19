"use server";

import { createClient } from "@/lib/supabase/server";

const BUCKET = "products";

export async function uploadProductImage(formData: FormData): Promise<{ url?: string; error?: string }> {
  const file = formData.get("file") as File | null;
  if (!file?.size) return { error: "No file provided" };

  const supabase = await createClient();
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { upsert: false });

  if (uploadError) return { error: uploadError.message };

  const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: publicUrl.publicUrl };
}
