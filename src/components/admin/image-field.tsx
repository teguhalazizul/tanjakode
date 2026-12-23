"use client";
import { ArrowLeft, ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { browserDb } from "@/lib/supabase/browser";

/** Mengecilkan gambar di browser dulu supaya website tetap ringan. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("Gambar gagal diproses"))), "image/webp", 0.9));
}

type Props = { id: string; images: string[]; multiple: boolean; dark: boolean; onChange: (update: (images: string[]) => string[]) => void; onBusy: (n: number) => void };

export function ImageField({ id, images, multiple, dark, onChange, onBusy }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(files: File[]) {
    setBusy(true); setError(""); onBusy(1);
    const bucket = browserDb().storage.from("media");
    try {
      for (const file of files) {
        const blob = await shrink(file);
        const path = `${crypto.randomUUID()}.${blob.type === "image/webp" ? "webp" : "png"}`;
        const { error } = await bucket.upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
        if (error) throw error;
        const url = bucket.getPublicUrl(path).data.publicUrl;
        onChange((list) => (multiple ? [...list, url] : [url]));
      }
    } catch {
      setError("Gambar belum terunggah. Pakai JPG, PNG, atau WebP, lalu coba lagi.");
    } finally {
      setBusy(false); onBusy(-1);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {images.map((src, i) => (
          <div key={src} className={`relative size-28 overflow-hidden rounded-md border border-line ${dark ? "bg-navy" : "bg-white"}`}>
            <Image src={src} alt={`Gambar ${i + 1}`} fill sizes="112px" className="object-contain p-1.5" />
            <button type="button" aria-label={`Hapus gambar ${i + 1}`} onClick={() => onChange((list) => list.filter((x) => x !== src))} className="absolute right-1 top-1 grid size-8 place-items-center rounded-md bg-navy text-ivory"><X className="size-4" /></button>
            {multiple && i > 0 && <button type="button" aria-label={`Majukan gambar ${i + 1}`} onClick={() => onChange((list) => { const n = [...list]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; return n; })} className="absolute left-1 top-1 grid size-8 place-items-center rounded-md bg-navy text-ivory"><ArrowLeft className="size-4" /></button>}
          </div>
        ))}
        <label htmlFor={id} className="grid size-28 cursor-pointer place-items-center rounded-md border border-dashed border-[#8f8c84] text-center text-sm font-medium text-muted focus-within:outline-2 focus-within:outline-teal hover:border-teal hover:text-teal">
          <span><ImagePlus className="mx-auto mb-1.5 size-6" strokeWidth={1.75} />{busy ? "Mengunggah..." : images.length && !multiple ? "Ganti" : "Pilih gambar"}</span>
          <input id={id} type="file" accept="image/png,image/jpeg,image/webp" multiple={multiple} disabled={busy} className="sr-only" onChange={(e) => { const files = [...(e.target.files ?? [])]; e.target.value = ""; if (files.length) upload(files); }} />
        </label>
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}
