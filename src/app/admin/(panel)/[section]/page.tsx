import { notFound } from "next/navigation";
import { Manager, type Item } from "@/components/admin/manager";
import { RESOURCES } from "@/lib/resources";
import { requireAdmin } from "@/lib/supabase/server";

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!Object.hasOwn(RESOURCES, section)) notFound();
  const { db } = await requireAdmin();
  const { data, error } = await db.from(RESOURCES[section].table).select("*").order("sort");
  if (error) throw new Error("Data belum bisa dimuat.");
  return <Manager key={section} section={section} items={data as Item[]} />;
}
