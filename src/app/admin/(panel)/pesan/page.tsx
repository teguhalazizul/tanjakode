import { Inbox } from "@/components/admin/inbox";
import { requireAdmin } from "@/lib/supabase/server";
import type { Message } from "@/lib/types";

export default async function Pesan() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from("messages").select("*").order("created_at", { ascending: false }).limit(200);
  if (error) throw new Error("Pesan belum bisa dimuat.");
  return <Inbox messages={data as Message[]} />;
}
