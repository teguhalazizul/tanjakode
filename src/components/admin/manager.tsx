"use client";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useOptimistic, useRef, useState, useTransition } from "react";
import { deleteRow, reorder, saveRow, setPublished, type Result } from "@/app/admin/actions";
import { RESOURCES, type Field } from "@/lib/resources";
import { ImageField } from "./image-field";

export type Item = { id: string; sort: number; published: boolean } & Record<string, unknown>;
type Values = Record<string, unknown>;

const empty = (fields: Field[]): Values =>
  Object.fromEntries(fields.map((f) => [f.name, f.type === "list" || f.type === "images" ? [] : (f.options?.[0].value ?? "")]));

export function Manager({ section, items }: { section: string; items: Item[] }) {
  const r = RESOURCES[section];
  const [list, setList] = useOptimistic(items);
  const [busy, start] = useTransition();
  const [notice, setNotice] = useState<{ text: string; bad?: boolean } | null>(null);
  const [editing, setEditing] = useState<{ id: string | null; values: Values } | null>(null);
  const [removing, setRemoving] = useState<Item | null>(null);

  const run = (next: Item[], action: () => Promise<Result>, done: string) =>
    start(async () => {
      setList(next);
      const result = await action();
      setNotice(result.ok ? { text: done } : { text: result.error, bad: true });
    });

  const move = (index: number, step: number) => {
    const next = [...list];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    run(next, () => reorder(section, next.map((x) => x.id)), "Urutan disimpan.");
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{r.title}</h1>
          <p className="mt-2 max-w-xl text-muted">{r.intro}</p>
        </div>
        <button className="btn btn-teal" onClick={() => setEditing({ id: null, values: empty(r.fields) })}><Plus className="size-5" />Tambah {r.singular}</button>
      </div>
      <p role="status" className={`mt-4 min-h-6 text-sm font-medium ${notice?.bad ? "text-danger" : "text-teal"}`}>{notice?.text}</p>
      {list.length === 0 && <p className="mt-2 border-y border-line py-10 text-muted">Belum ada {r.singular}. Bagian ini tidak tampil di website sampai ada isinya.</p>}
      <ul className="mt-2 divide-y divide-line border-y border-line">
        {list.map((item, i) => {
          const name = String(item[r.heading]);
          const thumb = r.thumb ? [item[r.thumb]].flat()[0] : null;
          return (
            <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
              {r.thumb && (
                <span className={`relative size-14 shrink-0 overflow-hidden rounded-md border border-line ${item.background === "dark" ? "bg-navy" : "bg-white"}`}>
                  {thumb ? <Image src={String(thumb)} alt="" fill sizes="56px" className={section === "klien" ? "object-contain p-1.5" : "object-cover object-top"} /> : null}
                </span>
              )}
              <span className={`min-w-0 flex-1 basis-48 ${item.published ? "" : "opacity-55"}`}>
                <span className="block font-semibold text-navy">{name}</span>
                <span className="block truncate text-sm text-muted">{String(item[r.sub] ?? "")}</span>
              </span>
              <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
                <input type="checkbox" role="switch" checked={item.published} disabled={busy} aria-label={`Tayangkan ${name}`} className="peer sr-only"
                  onChange={(e) => { const on = e.target.checked; run(list.map((x) => (x.id === item.id ? { ...x, published: on } : x)), () => setPublished(section, item.id, on), on ? `"${name}" ditayangkan.` : `"${name}" disembunyikan.`); }} />
                <span aria-hidden="true" className="flex h-6 w-10 items-center rounded-full bg-[#8f8c84] p-0.5 transition-colors after:size-5 after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:bg-teal peer-checked:after:translate-x-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal" />
                <span className="w-[4.5rem]">{item.published ? "Tayang" : "Sembunyi"}</span>
              </label>
              <span className="flex">
                <IconButton label={`Naikkan ${name}`} disabled={busy || i === 0} onClick={() => move(i, -1)}><ArrowUp /></IconButton>
                <IconButton label={`Turunkan ${name}`} disabled={busy || i === list.length - 1} onClick={() => move(i, 1)}><ArrowDown /></IconButton>
                <IconButton label={`Ubah ${name}`} onClick={() => setEditing({ id: item.id, values: item })}><Pencil /></IconButton>
                <IconButton label={`Hapus ${name}`} danger onClick={() => setRemoving(item)}><Trash2 /></IconButton>
              </span>
            </li>
          );
        })}
      </ul>
      {editing && <Editor section={section} {...editing} onClose={(saved) => { setEditing(null); if (saved) setNotice({ text: "Tersimpan." }); }} />}
      {removing && (
        <Dialog label="Hapus" narrow onClose={() => setRemoving(null)}>
          <h2 className="text-xl font-bold">Hapus &quot;{String(removing[r.heading])}&quot;?</h2>
          <p className="mt-2 text-muted">Data yang dihapus tidak bisa dikembalikan. Kalau hanya ingin menyembunyikannya, matikan tombol Tayang.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button className="btn btn-ghost" onClick={() => setRemoving(null)}>Batal</button>
            <button className="btn bg-danger text-white hover:bg-[#8f1b13]" onClick={() => { const target = removing; setRemoving(null); run(list.filter((x) => x.id !== target.id), () => deleteRow(section, target.id), "Terhapus."); }}>Hapus permanen</button>
          </div>
        </Dialog>
      )}
    </>
  );
}

function IconButton({ label, danger, children, ...props }: { label: string; danger?: boolean } & React.ComponentProps<"button">) {
  return (
    <button type="button" aria-label={label} title={label} className={`grid size-11 place-items-center rounded-md text-muted transition-colors [&>svg]:size-5 [&:not(:disabled)]:hover:bg-raised ${danger ? "hover:text-danger" : "hover:text-navy"} disabled:opacity-25`} {...props}>{children}</button>
  );
}

function Dialog({ label, narrow, onClose, children }: { label: string; narrow?: boolean; onClose: () => void; children: React.ReactNode }) {
  return (
    <dialog aria-label={label} ref={(el) => { if (el && !el.open) el.showModal(); }} onCancel={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); onClose(); } }}
      className={`bg-ivory p-6 text-charcoal backdrop:bg-navy/60 sm:p-8 ${narrow ? "m-auto w-[min(480px,92vw)] rounded-lg" : "my-0 ml-auto mr-0 h-dvh max-h-none w-[min(640px,100vw)] max-w-none"}`}>
      {children}
    </dialog>
  );
}

function Editor({ section, id, values: initial, onClose }: { section: string; id: string | null; values: Values; onClose: (saved: boolean) => void }) {
  const r = RESOURCES[section];
  const [values, setValues] = useState<Values>(initial);
  const [error, setError] = useState("");
  const [saving, start] = useTransition();
  const [uploads, setUploads] = useState(0);
  const dirty = useRef(false);
  const set = (name: string, value: unknown) => { dirty.current = true; setValues((v) => ({ ...v, [name]: value })); };
  const close = () => { if (!dirty.current || window.confirm("Tutup tanpa menyimpan perubahan?")) onClose(false); };
  return (
    <Dialog label={id ? `Ubah ${r.singular}` : `Tambah ${r.singular}`} onClose={close}>
      <form className="flex min-h-full flex-col" onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const result = await saveRow(section, id, Object.fromEntries(r.fields.map((f) => [f.name, values[f.name]])));
          if (result.ok) onClose(true); else setError(result.error);
        });
      }}>
        <h2 className="mb-7 text-2xl font-extrabold tracking-tight">{id ? "Ubah" : "Tambah"} {r.singular}</h2>
        <div className="space-y-6">
          {r.fields.map((f) => {
            const fid = `f-${f.name}`, hint = f.hint ? `${fid}-hint` : undefined;
            const common = { id: fid, className: "field", required: f.required, maxLength: f.max, "aria-describedby": hint };
            const value = values[f.name];
            return (
              <div key={f.name}>
                <label className="label" htmlFor={fid}>{f.label}</label>
                {f.type === "text" && <input {...common} value={String(value ?? "")} list={f.suggest && `${fid}-list`} onChange={(e) => set(f.name, e.target.value)} />}
                {f.suggest && <datalist id={`${fid}-list`}>{f.suggest.map((s) => <option key={s} value={s} />)}</datalist>}
                {f.type === "textarea" && <textarea {...common} rows={4} value={String(value ?? "")} onChange={(e) => set(f.name, e.target.value)} />}
                {f.type === "list" && <textarea {...common} rows={6} value={(value as string[]).join("\n")} onChange={(e) => set(f.name, e.target.value.split("\n"))} />}
                {f.type === "select" && <select {...common} value={String(value)} onChange={(e) => set(f.name, e.target.value)}>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>}
                {(f.type === "image" || f.type === "images") && (
                  <ImageField id={fid} multiple={f.type === "images"} dark={values.background === "dark"} images={([value].flat() as string[]).filter(Boolean)}
                    onBusy={(n) => setUploads((u) => u + n)} onChange={(update) => { dirty.current = true; setValues((v) => { const next = update(([v[f.name]].flat() as string[]).filter(Boolean)); return { ...v, [f.name]: f.type === "images" ? next : (next.at(-1) ?? "") }; }); }} />
                )}
                {f.hint && <p id={hint} className="mt-1.5 text-sm text-muted">{f.hint}</p>}
              </div>
            );
          })}
        </div>
        <div className="sticky bottom-[-24px] mt-auto flex flex-wrap items-center gap-3 bg-ivory pb-6 pt-6 sm:bottom-[-32px]">
          <button className="btn btn-teal" disabled={saving || uploads > 0}>{uploads > 0 ? "Menunggu gambar..." : saving ? "Menyimpan..." : "Simpan"}</button>
          <button type="button" className="btn btn-ghost" onClick={close}>Batal</button>
          {error && <p role="alert" className="basis-full text-sm font-medium text-danger">{error}</p>}
        </div>
      </form>
    </Dialog>
  );
}
