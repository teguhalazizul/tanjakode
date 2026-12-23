"use client";
import { useState, useTransition } from "react";
import { saveSettings } from "@/app/admin/actions";
import type { Settings } from "@/lib/types";

type Key = Exclude<keyof Settings, "steps">;
const GROUPS: { title: string; fields: { key: Key; label: string; long?: boolean; hint?: string }[] }[] = [
  { title: "Bagian paling atas", fields: [{ key: "hero_title", label: "Judul utama" }, { key: "hero_text", label: "Penjelasan", long: true }] },
  { title: "Kontak", fields: [
    { key: "whatsapp", label: "Nomor WhatsApp", hint: "Boleh ditulis 08... atau 62..." }, { key: "whatsapp_text", label: "Awal pesan WhatsApp", hint: "Disambung otomatis dengan nama layanan yang diklik." },
    { key: "email", label: "Email", hint: "Kosongkan kalau belum ada." }, { key: "location", label: "Lokasi" } ] },
  { title: "Media sosial", fields: [{ key: "instagram", label: "Instagram" }, { key: "tiktok", label: "TikTok" }, { key: "youtube", label: "YouTube" }, { key: "linkedin", label: "LinkedIn" }] },
  { title: "Tampilan di Google", fields: [{ key: "seo_title", label: "Judul" }, { key: "seo_description", label: "Deskripsi", long: true }] },
];

export function SettingsForm({ initial }: { initial: Settings }) {
  const [values, setValues] = useState(initial);
  const [notice, setNotice] = useState<{ text: string; bad?: boolean } | null>(null);
  const [saving, start] = useTransition();
  const set = (patch: Partial<Settings>) => { setNotice(null); setValues((v) => ({ ...v, ...patch })); };
  const setStep = (i: number, patch: Partial<Settings["steps"][number]>) => set({ steps: values.steps.map((s, k) => (k === i ? { ...s, ...patch } : s)) });
  return (
    <form onSubmit={(e) => { e.preventDefault(); start(async () => { const r = await saveSettings(values); setNotice(r.ok ? { text: "Tersimpan dan sudah tampil di website." } : { text: r.error, bad: true }); }); }}>
      <h1 className="text-3xl font-extrabold tracking-tight">Pengaturan</h1>
      <p className="mt-2 text-muted">Teks utama, kontak, dan media sosial.</p>
      <div className="mt-8">
        {GROUPS.map((g) => (
          <fieldset key={g.title} className="grid gap-5 border-t border-line py-8 lg:grid-cols-[220px_1fr]">
            <legend className="float-left font-head text-lg font-bold text-navy">{g.title}</legend>
            <div className="space-y-5">
              {g.fields.map((f) => (
                <div key={f.key}>
                  <label className="label" htmlFor={f.key}>{f.label}</label>
                  {f.long ? <textarea id={f.key} className="field" rows={3} value={values[f.key]} onChange={(e) => set({ [f.key]: e.target.value })} /> : <input id={f.key} className="field" value={values[f.key]} onChange={(e) => set({ [f.key]: e.target.value })} />}
                  {f.hint && <p className="mt-1.5 text-sm text-muted">{f.hint}</p>}
                </div>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset className="grid gap-5 border-t border-line py-8 lg:grid-cols-[220px_1fr]">
          <legend className="float-left font-head text-lg font-bold text-navy">Cara kerja</legend>
          <div className="space-y-6">
            {values.steps.map((s, i) => (
              <div key={i} className="grid gap-3 sm:grid-cols-[180px_1fr]">
                <div><label className="label" htmlFor={`st-${i}`}>Langkah {i + 1}</label><input id={`st-${i}`} className="field" value={s.title} onChange={(e) => setStep(i, { title: e.target.value })} /></div>
                <div><label className="label" htmlFor={`sx-${i}`}>Penjelasan</label><textarea id={`sx-${i}`} className="field" rows={2} value={s.text} onChange={(e) => setStep(i, { text: e.target.value })} /></div>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-line bg-ivory py-4">
        <button className="btn btn-teal" disabled={saving}>{saving ? "Menyimpan..." : "Simpan pengaturan"}</button>
        <p role="status" className={`text-sm font-medium ${notice?.bad ? "text-danger" : "text-teal"}`}>{notice?.text}</p>
      </div>
    </form>
  );
}
