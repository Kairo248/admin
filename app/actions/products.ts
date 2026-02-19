"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Product, ProductInsert, ProductUpdate } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function createProduct(payload: ProductInsert) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .insert({
      name: payload.name,
      description: payload.description ?? null,
      price: Number(payload.price),
      category: payload.category,
      image_url: payload.image_url ?? null,
      is_new: payload.is_new ?? false,
      is_on_special: payload.is_on_special ?? false,
      is_on_promotion: payload.is_on_promotion ?? false,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };
  revalidatePath("/products");
  return { data: data as { id: string } };
}

export async function updateProduct(id: string, payload: ProductUpdate) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({
      ...(payload.name !== undefined && { name: payload.name }),
      ...(payload.description !== undefined && { description: payload.description }),
      ...(payload.price !== undefined && { price: Number(payload.price) }),
      ...(payload.category !== undefined && { category: payload.category }),
      ...(payload.image_url !== undefined && { image_url: payload.image_url }),
      ...(payload.is_new !== undefined && { is_new: payload.is_new }),
      ...(payload.is_on_special !== undefined && { is_on_special: payload.is_on_special }),
      ...(payload.is_on_promotion !== undefined && { is_on_promotion: payload.is_on_promotion }),
    })
    .eq("id", id);

  if (error) return { error: error.message };
  revalidatePath("/products");
  return {};
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) return { error: error.message };
  revalidatePath("/products");
  return {};
}
