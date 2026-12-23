import Link from "next/link";
import { RESOURCES } from "@/lib/resources";
import { requireAdmin } from "@/lib/supabase/server";
import type { Message } from "@/lib/types";

const tanggal = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });

export default async function Dashboard() {
  const { db } = await requireAdmin();
  const [stats, { data: latest }] = await Promise.all([
    Promise.all(Object.entries(RESOURCES).map(async ([key, r]) => {
      const { data } = await db.from(r.table).select("published");
      return { key, title: r.title, total: data?.length ?? 0, live: data?.filter((x) => x.published).length ?? 0 };
    })),
    db.from("messages").select("*").order("created_at", { ascending: false }).limit(5),
  ]);
  const messages = (latest ?? []) as Message[];
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Ringkasan</h1>
      <p className="mt-2 text-muted">Perubahan yang Anda simpan langsung tampil di website.</p>
      <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.key} className="bg-raised">
            <Link href={`/admin/${s.key}`} className="block p-5 transition-colors hover:bg-white">
              <span className="font-semibold text-navy">{s.title}</span>
              <span className="mt-3 block font-head text-3xl font-extrabold tabular-nums text-navy">{s.live}</span>
              <span className="text-sm text-muted">{s.live === s.total ? "tayang" : `tayang dari ${s.total}`}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold">Pesan terbaru</h2>
        <Link href="/admin/pesan" className="font-semibold text-teal hover:underline">Buka semua</Link>
      </div>
      {messages.length ? (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {messages.map((m) => (
            <li key={m.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4">
              <span className={m.is_read ? "" : "font-semibold text-navy"}>{m.name}</span>
              <span className="min-w-0 flex-1 basis-60 truncate text-muted">{m.message}</span>
              <time className="text-sm text-muted">{tanggal.format(new Date(m.created_at))}</time>
            </li>
          ))}
        </ul>
      ) : <p className="mt-4 border-y border-line py-8 text-muted">Belum ada pesan. Pesan dari formulir kontak akan muncul di sini.</p>}
    </>
  );
}
