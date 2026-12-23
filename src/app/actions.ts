"use server";
import { createClient } from "@supabase/supabase-js";
import { hasSupabase, SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";

export type ContactState = { status: "idle" | "sent" | "error"; error?: string; values?: Record<string, string> };

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const get = (key: string) => String(form.get(key) ?? "").trim();
  const values = { name: get("name"), contact: get("contact"), service: get("service"), message: get("message") };
  // Kolom jebakan: tidak terlihat manusia, hanya diisi bot.
  if (get("website")) return { status: "sent" };
  if (values.name.length < 2 || values.name.length > 100) return { status: "error", error: "Isi nama Anda dulu.", values };
  if (values.contact.length < 5 || values.contact.length > 120) return { status: "error", error: "Isi nomor WhatsApp atau email supaya kami bisa membalas.", values };
  if (values.message.length < 5) return { status: "error", error: "Ceritakan sedikit kebutuhan Anda.", values };
  if (values.message.length > 3000) return { status: "error", error: "Pesannya terlalu panjang. Maksimal 3.000 karakter.", values };
  const failed: ContactState = { status: "error", error: "Pesan belum terkirim. Coba lagi, atau hubungi kami lewat WhatsApp.", values };
  if (!hasSupabase) return failed;
  const db = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { error } = await db.from("messages").insert({ ...values, service: values.service.slice(0, 120) });
  if (error) {
    console.error("Pesan gagal disimpan:", error.message);
    return failed;
  }
  return { status: "sent" };
}
