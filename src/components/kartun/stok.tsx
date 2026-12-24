"use client";
import { useState } from "react";
import { ADMIN, GUDANG, Orang, SALES } from "./orang";

const TIM = [["Gudang", GUDANG, "50", "Lihat buku"], ["Sales", SALES, "200", "Lihat Excel"], ["Admin", ADMIN, "-3", "Lihat file_final_fix"]] as const;
const WARNA = ["#ffc53d", "#f06595", "#fffdf8", "#4dabf7", "#ff7a45"];

/** Pertanyaan yang sama, sebelum dan sesudah semua bagian memakai satu data. */
export function StokBerapa() {
  const [rapi, setRapi] = useState(false);
  return (
    <section aria-labelledby="stok" className={`relative overflow-hidden border-y-[3px] border-navy transition-colors duration-500 ${rapi ? "bg-teal" : "bg-[#c4323a]"}`}>
      {rapi && <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">{Array.from({ length: 36 }, (_, k) => <span key={k} className="konfeti" style={{ left: `${(k * 37) % 100}%`, background: WARNA[k % 5], animationDelay: `${(k % 9) * 0.07}s`, "--g": `${((k * 53) % 200) - 100}px` } as React.CSSProperties} />)}</div>}
      <div className="wrap relative grid items-end gap-x-12 gap-y-10 pt-16 lg:grid-cols-[1fr_1.45fr] lg:pt-24">
        <div className="on-dark lg:pb-24">
          <h2 id="stok" className="title !text-ivory">&ldquo;Stok kita berapa?&rdquo;</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ivory lg:min-h-[7.5rem]" aria-live="polite">
            {rapi ? "Sales menjual 10, stok gudang langsung berkurang. Semua bagian membaca angka yang sama, dan bos bisa cuti." : "Satu pertanyaan, tiga jawaban. Yang salah bukan orangnya, tapi datanya jalan sendiri-sendiri."}
          </p>
          <div role="group" aria-label="Bandingkan" className="mt-7 inline-flex rounded-full border-[3px] border-navy bg-raised p-1">
            {[["Tanpa sistem", false], ["Pakai sistem", true]].map(([label, v]) => (
              <button key={String(label)} type="button" aria-pressed={rapi === v} onClick={() => setRapi(v as boolean)} className={`min-h-12 rounded-full px-5 font-head font-bold transition-colors sm:px-6 ${rapi === v ? "bg-navy text-ivory" : "text-navy hover:bg-line"}`}>{label}</button>
            ))}
          </div>
        </div>
        <ul className="grid grid-cols-3 items-end gap-1 sm:gap-6">
          {TIM.map(([nama, spek, angka, dari], k) => (
            <li key={nama} className="text-center">
              <div key={String(rapi)} className="muncul inline-block" style={{ animationDelay: `${k * 0.12}s` }}>
                <span className={`relative block rounded-2xl border-[3px] border-navy px-4 py-1 font-head text-4xl font-extrabold tabular-nums sm:px-7 sm:py-2 sm:text-6xl ${rapi ? "bg-bright text-navy" : k === 2 ? "bg-navy text-ivory" : "bg-raised text-navy"}`}>{rapi ? "40" : angka}</span>
              </div>
              <p className="mt-3 min-h-10 text-[13px] font-medium leading-tight text-ivory sm:text-base">{nama}<span className="block opacity-90">{rapi ? "Lihat sistem" : dari}</span></p>
              <svg viewBox="-205 -245 410 480" data-tokoh className="tokoh mt-2 block w-full" aria-hidden="true">
                <g className={rapi ? "lompat" : "gelisah"} style={{ animationDelay: `${k * -0.23}s` }}><Orang spek={spek} mulut={rapi ? "lebar" : (["teriak", "teriak", "datar"] as const)[k]} alis={rapi ? 0 : -0.7} lelah={k === 2 ? (rapi ? 0 : 0.5) : 0} /></g>
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
