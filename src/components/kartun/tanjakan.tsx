"use client";
import { useEffect, useState } from "react";
import { ADMIN, BOS, GUDANG, INK, MASKOT, Orang, SALES, type Spek } from "./orang";

const SUDUT = 11.4, PANJANG = 1680;
const JALAN = ["KASIR", "ERP", "WEBSITE", "GUDANG", "ABSENSI", "KLINIK"];
type Nama = "sales" | "admin" | "gudang" | "bos" | "maskot";
const OBROLAN: [Nama, string][] = [
  ["bos", "Stok kita berapa?!"], ["sales", "Sudah saya jual semua, Bos!"], ["admin", "Di Excel saya... minus tiga."], ["maskot", "Tenang, kita rapikan."],
  ["gudang", "Berat juga, Bos."], ["bos", "Ayo, dikit lagi!"], ["maskot", "Pelan-pelan, asal naik."],
];
const TINGGI: Record<Nama, number> = { sales: 232, admin: 236, gudang: 230, bos: 302, maskot: 262 };

function Kaki({ x, warna, tunda }: { x: number; warna: string; tunda?: boolean }) {
  return (
    <g transform={`translate(${x} 318)`}>
      <g className={`langkah ${tunda ? "langkah-b" : ""}`}>
        <path d="M0 0 V150" stroke={INK} strokeWidth={72} strokeLinecap="round" /><path d="M0 0 V146" stroke={warna} strokeWidth={56} strokeLinecap="round" />
        <path d="M-40 176 C-40 134 22 128 44 146 C82 150 92 160 90 180 Z" fill="#fffdf8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      </g>
    </g>
  );
}

export function Pejalan({ spek, celana, x, s, tangan, tunda = 0, children }: { spek: Spek; celana: string; x: number; s: number; tangan: string; tunda?: number; children?: React.ReactNode }) {
  const kulit = { terang: "#f0c29c", sawo: "#e0a57a", gelap: "#b97a52" }[spek.kulit ?? "terang"];
  const ujung = (tangan.match(/-?\d+/g) ?? []).slice(-2).map(Number);
  return (
    <g transform={`translate(${x} 4) rotate(${SUDUT * 0.55}) scale(${s}) translate(0 -494)`}>
      <Kaki x={-58} warna={celana} tunda /><Kaki x={58} warna={celana} />
      <g className="ayun" style={{ animationDelay: `${tunda}s` }}>
        {children}
        <Orang spek={spek} />
        <path d={tangan} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" /><path d={tangan} fill="none" stroke={spek.baju} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={ujung[0]} cy={ujung[1]} r={36} fill={kulit} stroke={INK} strokeWidth={8} />
      </g>
    </g>
  );
}

/** Adegan utama: tim kantor mendorong bisnisnya menanjak, dipandu maskot bertanjak. */
export function Tanjakan({ className }: { className?: string }) {
  const [i, setI] = useState(-1);
  const [klik, setKlik] = useState<[Nama, string] | null>(null);
  useEffect(() => {
    const a = setTimeout(() => setI(0), 1900);
    const b = setInterval(() => { if (!document.hidden) { setKlik(null); setI((n) => (n + 1) % OBROLAN.length); } }, 3600);
    return () => { clearTimeout(a); clearInterval(b); };
  }, []);
  const bicara = klik ?? (i >= 0 ? OBROLAN[i] : null);
  const sapa = (n: Nama) => { const p = OBROLAN.filter(([x]) => x === n); setKlik(p[Math.floor(Math.random() * p.length)]); };
  const posisi: Record<Nama, number> = { sales: 742, admin: 850, gudang: 952, bos: 1112, maskot: 1288 };
  const tokoh = (n: Nama, el: React.ReactNode) => <g key={n} data-tokoh className="tokoh" onClick={() => sapa(n)}>{el}</g>;
  return (
    <svg viewBox="0 0 1440 760" className={className} aria-hidden="true">
      <g fill="#24bfab"><path d="M-40 760 L250 330 L330 300 L300 380 L560 760Z" /><path d="M430 760 L760 250 L860 208 L826 300 L1140 760Z" opacity={0.7} /><path d="M980 760 L1300 190 L1400 140 L1364 240 L1700 760Z" /></g>
      <circle cx={1236} cy={196} r={128} fill="#ffc53d" className="matahari" />
      {[[905, 132, 0.62, 0], [1060, 150, 0.34, -9]].map(([x, y, s, d]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path className="awan" style={{ animationDelay: `${d}s` }} d="M-88 34 C-128 34 -128 -14 -86 -14 C-82 -56 -20 -62 -6 -30 C22 -58 76 -38 66 -4 C108 -10 112 34 72 34Z" fill="#fffdf8" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>
      ))}
      <g transform={`translate(0 726) rotate(-${SUDUT})`}>
        <rect x={-200} y={0} width={2000} height={900} fill={INK} />
        <g className="jalan">
          {[0, PANJANG].map((dx) => (
            <g key={dx} transform={`translate(${dx - 200} 0)`}>
              {JALAN.map((n, k) => (
                <g key={n} transform={`translate(${k * 280 + 40} 0)`}>
                  <path d="M0 -2 q-10 -30 -22 -34 M0 -2 q0 -36 6 -46 M0 -2 q12 -24 26 -26" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                  <text x={40} y={92} className="font-head" fontSize={44} fontWeight={800} fill="#24446f">{n}</text>
                  <path d="M150 -1 a16 13 0 0 1 32 0Z" fill="#f7f4ec" stroke={INK} strokeWidth={5} />
                </g>
              ))}
            </g>
          ))}
        </g>
        <path d="M-200 0 H1800" stroke="#f7f4ec" strokeWidth={8} />
        <g className="datang">
          {tokoh("sales", <Pejalan spek={SALES} celana="#4c2fb0" x={posisi.sales} s={0.35} tangan="M118 214 L250 190" tunda={-0.1} />)}
          {tokoh("admin", <Pejalan spek={ADMIN} celana="#33507a" x={posisi.admin} s={0.35} tangan="M112 214 L230 196" tunda={-0.3} />)}
          {tokoh("gudang", <Pejalan spek={GUDANG} celana="#33507a" x={posisi.gudang} s={0.35} tangan="M118 210 L236 176" tunda={-0.2} />)}
          <path d="M1196 -86 Q1225 -72 1258 -92" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
          {tokoh("bos", (
            <g className="gerobak">
              <g transform="translate(1112 -232) rotate(4) scale(.36)"><g className="ayun"><Orang spek={BOS} />
                <path d="M110 210 L212 120" stroke={INK} strokeWidth={64} strokeLinecap="round" /><path d="M110 210 L212 120" stroke="#33507a" strokeWidth={48} strokeLinecap="round" />
                <path d="M196 70 L330 14 V146 L196 100Z" fill="#e5484d" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><circle cx={212} cy={112} r={34} fill="#f0c29c" stroke={INK} strokeWidth={8} /></g></g>
              <rect x={1024} y={-146} width={176} height={116} rx={10} fill="#d9a066" stroke={INK} strokeWidth={6} />
              <path d="M1024 -112 H1200" stroke={INK} strokeWidth={5} /><text x={1112} y={-58} textAnchor="middle" className="font-head" fontSize={25} fontWeight={800} fill={INK}>BISNIS ANDA</text>
            </g>
          ))}
          {[1062, 1162].map((x) => <g key={x} transform={`translate(${x} -24)`}><g className="roda"><circle r={24} fill="#fffdf8" stroke={INK} strokeWidth={8} /><path d="M-20 0 H20 M0 -20 V20" stroke={INK} strokeWidth={5} /></g></g>)}
          {tokoh("maskot", (
            <Pejalan spek={MASKOT} celana="#0f766e" x={posisi.maskot} s={0.38} tangan="M-116 210 L-86 268" tunda={-0.4}>
              <g className="bendera"><path d="M176 330 V-210" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M184 -206 C250 -240 300 -170 380 -206 V-66 C300 -30 250 -100 184 -66Z" fill="#ffc53d" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M240 -112 L278 -168 L316 -112 M278 -168 L298 -184" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>
            </Pejalan>
          ))}
          {bicara && (() => {
            const [n, teks] = bicara, lebar = teks.length * 11.6 + 44, x = Math.max(702 + lebar / 2, Math.min(posisi[n], 1428 - lebar / 2)), naik = Math.max(0, x + lebar / 2 - posisi[n] - 60) * (n === "bos" || n === "maskot" ? 0 : 0.24);
            return (
              <g key={teks} transform={`translate(${x} ${-TINGGI[n] - 22 - naik}) rotate(${SUDUT})`}>
                <g className="balon"><path d={`M${posisi[n] - x - 12} -4 L${posisi[n] - x} ${20 + naik * 0.8} L${posisi[n] - x + 14} -4`} fill="#fffdf8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                  <rect x={-lebar / 2} y={-52} width={lebar} height={50} rx={18} fill="#fffdf8" stroke={INK} strokeWidth={5} /><path d={`M${posisi[n] - x - 9} -4 H${posisi[n] - x + 11}`} stroke="#fffdf8" strokeWidth={7} />
                  <text y={-20} textAnchor="middle" className="font-head" fontSize={21} fontWeight={800} fill={INK}>{teks}</text></g>
              </g>
            );
          })()}
        </g>
      </g>
    </svg>
  );
}
