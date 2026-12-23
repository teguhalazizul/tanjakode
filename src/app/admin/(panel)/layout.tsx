import { Sidebar } from "@/components/admin/sidebar";
import { requireAdmin } from "@/lib/supabase/server";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const { db, user } = await requireAdmin();
  const { count } = await db.from("messages").select("id", { count: "exact", head: true }).eq("is_read", false);
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[256px_1fr]">
      <Sidebar unread={count ?? 0} email={user.email ?? ""} />
      <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-12 lg:py-12"><div className="mx-auto max-w-5xl">{children}</div></main>
    </div>
  );
}
