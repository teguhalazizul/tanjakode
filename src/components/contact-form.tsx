"use client";
import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

export function ContactForm({ services, whatsapp }: { services: string[]; whatsapp: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });
  if (state.status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center gap-5">
        <h3 className="text-3xl font-extrabold tracking-tight">Pesan Anda sudah kami terima.</h3>
        <p className="text-lg text-muted">Kami akan membalas lewat kontak yang Anda tulis. Kalau ingin lebih cepat, lanjutkan obrolannya di WhatsApp.</p>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-teal">Lanjut di WhatsApp</a>
      </div>
    );
  }
  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="name">Nama</label>
        <input className="field" id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} defaultValue={state.values?.name} />
      </div>
      <div>
        <label className="label" htmlFor="contact">WhatsApp atau email</label>
        <input className="field" id="contact" name="contact" required minLength={5} maxLength={120} defaultValue={state.values?.contact} />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="service">Yang Anda butuhkan</label>
        <select key={state.values?.service} className="field" id="service" name="service" defaultValue={state.values?.service ?? ""}>
          <option value="">Belum tahu, bantu pilihkan</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="message">Ceritakan kebutuhan Anda</label>
        <textarea className="field" id="message" name="message" rows={5} required minLength={5} maxLength={3000} defaultValue={state.values?.message} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn btn-teal" disabled={pending}>{pending ? "Mengirim..." : "Kirim pesan"}</button>
        {state.status === "error" && <p role="alert" className="text-sm font-medium text-danger">{state.error}</p>}
      </div>
    </form>
  );
}
