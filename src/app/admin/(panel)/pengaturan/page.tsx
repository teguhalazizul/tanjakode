import { SettingsForm } from "@/components/admin/settings-form";
import raw from "@/lib/content-default.json";
import { requireAdmin } from "@/lib/supabase/server";
import type { Settings } from "@/lib/types";

export default async function Pengaturan() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from("settings").select("data").eq("id", 1).single();
  if (error) throw new Error("Pengaturan belum bisa dimuat.");
  return <SettingsForm initial={{ ...raw.settings, ...(data.data as Partial<Settings>) }} />;
}
