"use client";
import { useState, useTransition } from "react";
import { deleteMessage, markMessage, type Result } from "@/app/admin/actions";
import { waLink } from "@/lib/links";
import type { Message } from "@/lib/types";

const tanggal = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });

function replyLink(m: Message) {
  const text = `Halo ${m.name}, terima kasih sudah menghubungi Tanjakode.`;
  if (/^\S+@\S+\.\S+$/.test(m.contact)) return { href: `mailto:${m.contact}?subject=${encodeURIComponent("Tanjakode")}&body=${encodeURIComponent(text)}`, label: "Balas lewat email" };
  const digits = m.contact.replace(/\D/g, "").replace(/^0/, "62");
  return digits.length >= 9 ? { href: waLink(digits, text), label: "Balas lewat WhatsApp" } : null;
}

export function Inbox({ messages }: { messages: Message[] }) {
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  const [asking, setAsking] = useState<string | null>(null);
  const run = (action: () => Promise<Result>) => start(async () => { const r = await action(); setError(r.ok ? "" : r.error); });
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Pesan masuk</h1>
      <p className="mt-2 text-muted">Dari formulir kontak di website.</p>
      <p role="alert" className="mt-4 min-h-6 text-sm font-medium text-danger">{error}</p>
      {messages.length === 0 && <p className="border-y border-line py-10 text-muted">Belum ada pesan.</p>}
      <ul className="space-y-4">
        {messages.map((m) => {
          const reply = replyLink(m);
          return (
            <li key={m.id} className={`rounded-md border p-5 sm:p-6 ${m.is_read ? "border-line" : "border-teal bg-raised"}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-lg font-bold">{m.name}{!m.is_read && <span className="ml-3 rounded bg-teal px-2 py-0.5 align-middle font-sans text-xs font-semibold text-ivory">Baru</span>}</h2>
                <time className="text-sm text-muted">{tanggal.format(new Date(m.created_at))}</time>
              </div>
              <p className="mt-1 break-words text-sm text-muted">{m.contact}{m.service && `, tentang ${m.service}`}</p>
              <p className="mt-4 max-w-2xl whitespace-pre-line break-words leading-relaxed">{m.message}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {reply && <a href={reply.href} target="_blank" rel="noopener noreferrer" className="btn btn-teal !min-h-11">{reply.label}</a>}
                <button className="btn btn-ghost !min-h-11" disabled={busy} onClick={() => run(() => markMessage(m.id, !m.is_read))}>{m.is_read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}</button>
                {asking === m.id
                  ? <><button className="btn !min-h-11 bg-danger text-white" disabled={busy} onClick={() => { setAsking(null); run(() => deleteMessage(m.id)); }}>Hapus permanen</button><button className="min-h-11 px-2 font-semibold text-muted" onClick={() => setAsking(null)}>Batal</button></>
                  : <button className="min-h-11 px-2 font-semibold text-muted hover:text-danger" onClick={() => setAsking(m.id)}>Hapus</button>}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
