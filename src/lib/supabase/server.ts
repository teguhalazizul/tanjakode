import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SUPABASE_KEY, SUPABASE_URL } from "../env";

export async function serverDb() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server Component tidak boleh menulis cookie; proxy.ts yang memperbarui sesi.
        }
      },
    },
  });
}

/** Dipanggil di setiap halaman dan aksi admin. RLS di database tetap menjadi penjaga terakhir. */
export async function requireAdmin() {
  const db = await serverDb();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: admin } = await db.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!admin) redirect("/admin/login?akses=ditolak");
  return { db, user: data.user };
}
