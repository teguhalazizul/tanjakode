"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabase } from "@/lib/env";
import { RESOURCES } from "@/lib/resources";
import { requireAdmin, serverDb } from "@/lib/supabase/server";
import type { Settings } from "@/lib/types";

export type Result = { ok: true } | { ok: false; error: string };

const refresh = () => revalidatePath("/", "layout");
const fail = (error: string): Result => ({ ok: false, error });

function resource(key: string) {
  if (!Object.hasOwn(RESOURCES, key)) throw new Error("Bagian tidak dikenal.");
  return RESOURCES[key];
}

export async function signIn(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  if (!hasSupabase) return { error: "Supabase belum terhubung. Isi alamat dan kuncinya di pengaturan server." };
  const db = await serverDb();
  const { data, error } = await db.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  });
  if (error) {
    return { error: error.code === "invalid_credentials" ? "Email atau kata sandi salah." : "Belum bisa masuk. Coba lagi sebentar lagi." };
  }
  const { data: admin } = await db.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!admin) {
    await db.auth.signOut();
    return { error: "Akun ini belum diberi akses admin." };
  }
  redirect("/admin");
}

export async function signOut() {
  const db = await serverDb();
  await db.auth.signOut();
  redirect("/admin/login");
}

export async function saveRow(key: string, id: string | null, values: Record<string, unknown>): Promise<Result> {
  const { db } = await requireAdmin();
  const { table, fields } = resource(key);
  const row: Record<string, unknown> = {};
  for (const field of fields) {
    const value = values[field.name];
    if (field.type === "list" || field.type === "images") {
      row[field.name] = Array.isArray(value) ? value.map((v) => String(v).trim()).filter(Boolean) : [];
      continue;
    }
    const text = String(value ?? "").trim();
    if (field.required && !text) return fail(`${field.label} wajib diisi.`);
    if (field.max && text.length > field.max) return fail(`${field.label} maksimal ${field.max} karakter.`);
    if (field.options && !field.options.some((o) => o.value === text)) return fail(`Pilihan ${field.label} tidak dikenal.`);
    if (field.name === "url" && text && !/^https?:\/\//.test(text)) return fail("Alamat website harus diawali https://");
    row[field.name] = text;
  }
  if (id) {
    const { data, error } = await db.from(table).update(row).eq("id", id).select("id");
    if (error || !data.length) return fail("Perubahan belum tersimpan. Coba lagi.");
  } else {
    const { data: last } = await db.from(table).select("sort").order("sort", { ascending: false }).limit(1).maybeSingle();
    const { error } = await db.from(table).insert({ ...row, sort: (last?.sort ?? 0) + 1 });
    if (error) return fail("Data baru belum tersimpan. Coba lagi.");
  }
  refresh();
  return { ok: true };
}

export async function setPublished(key: string, id: string, published: boolean): Promise<Result> {
  const { db } = await requireAdmin();
  const { data, error } = await db.from(resource(key).table).update({ published }).eq("id", id).select("id");
  if (error || !data.length) return fail("Status belum berubah. Coba lagi.");
  refresh();
  return { ok: true };
}

export async function reorder(key: string, ids: string[]): Promise<Result> {
  const { db } = await requireAdmin();
  const { table } = resource(key);
  const results = await Promise.all(ids.slice(0, 500).map((id, i) => db.from(table).update({ sort: i + 1 }).eq("id", id)));
  refresh();
  return results.some((r) => r.error) ? fail("Urutan belum tersimpan semuanya. Muat ulang halaman ini.") : { ok: true };
}

export async function deleteRow(key: string, id: string): Promise<Result> {
  const { db } = await requireAdmin();
  const { data, error } = await db.from(resource(key).table).delete().eq("id", id).select("id");
  if (error || !data.length) return fail("Belum terhapus. Coba lagi.");
  refresh();
  return { ok: true };
}

const URL_KEYS = ["instagram", "tiktok", "youtube", "linkedin"] as const;

export async function saveSettings(values: Settings): Promise<Result> {
  const { db } = await requireAdmin();
  const text = (key: keyof Settings) => String(values[key] ?? "").trim();
  if (!text("hero_title")) return fail("Judul utama wajib diisi.");
  const whatsapp = text("whatsapp").replace(/\D/g, "").replace(/^0/, "62");
  if (whatsapp.length < 9) return fail("Nomor WhatsApp belum lengkap.");
  for (const key of URL_KEYS) if (text(key) && !/^https:\/\//.test(text(key))) return fail(`Alamat ${key} harus diawali https://`);
  const data: Settings = {
    hero_title: text("hero_title"), hero_text: text("hero_text"), whatsapp, whatsapp_text: String(values.whatsapp_text ?? ""),
    email: text("email"), location: text("location"), instagram: text("instagram"), tiktok: text("tiktok"),
    youtube: text("youtube"), linkedin: text("linkedin"), seo_title: text("seo_title"), seo_description: text("seo_description"),
    steps: (Array.isArray(values.steps) ? values.steps : [])
      .map((s) => ({ title: String(s.title ?? "").trim(), text: String(s.text ?? "").trim() }))
      .filter((s) => s.title),
  };
  const { data: saved, error } = await db.from("settings").update({ data, updated_at: new Date().toISOString() }).eq("id", 1).select("id");
  if (error || !saved.length) return fail("Pengaturan belum tersimpan. Coba lagi.");
  refresh();
  return { ok: true };
}

export async function markMessage(id: string, is_read: boolean): Promise<Result> {
  const { db } = await requireAdmin();
  const { error } = await db.from("messages").update({ is_read }).eq("id", id);
  if (error) return fail("Status pesan belum berubah.");
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function deleteMessage(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  const { error } = await db.from("messages").delete().eq("id", id);
  if (error) return fail("Pesan belum terhapus.");
  revalidatePath("/admin", "layout");
  return { ok: true };
}
