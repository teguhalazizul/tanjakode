/** Tokoh kartun Tanjakode, digambar sebagai SVG. Pusat (0,0) ada di wajah; badan berakhir di y=340. */
export const INK = "#0b1f3a";
const KULIT = { terang: "#f0c29c", sawo: "#e0a57a", gelap: "#b97a52" };
const HITAM = "#23242e", COKLAT = "#5b3a29";

export type Spek = {
  kulit?: keyof typeof KULIT; baju: string; motif?: "jas" | "rompi" | "kerah" | "celemek" | "dokter" | "hoodie" | "kaos" | "toga";
  rambut?: "botak" | "cepak" | "keriting" | "panjang" | "cepol" | "kuncir" | "hijab"; warnaRambut?: string;
  topi?: "helm" | "koki" | "topi" | "toga" | "peci" | "rimba" | "tanjak"; warnaTopi?: string;
  kacamata?: "bulat" | "hitam"; kumis?: boolean; headset?: boolean; stetoskop?: boolean; anting?: boolean;
  mulut?: Mulut; alis?: number; lelah?: number;
};
export type Mulut = "senyum" | "lebar" | "teriak" | "datar" | "sedih";

const Garis = ({ d, isi = "none", w = 8, c = INK }: { d: string; isi?: string; w?: number; c?: string }) => (
  <path d={d} fill={isi} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

function Wajah({ mulut = "senyum", alis = 0, lelah = 0, kulit, kumis }: { mulut?: Mulut; alis?: number; lelah?: number; kulit: string; kumis?: boolean }) {
  return (
    <>
      <g className="kedip">
        {[-48, 48].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={-8} rx={27} ry={31} fill="#fff" stroke={INK} strokeWidth={6} />
            <g className="pupil"><circle cx={x} cy={-5} r={12.5} fill={INK} /><circle cx={x + 4} cy={-10} r={4.2} fill="#fff" /></g>
            {lelah > 0 && <><rect x={x - 33} y={-44} width={66} height={64 * lelah} rx={8} fill={kulit} /><Garis d={`M${x - 27} ${-44 + 64 * lelah} h54`} w={7} /></>}
          </g>
        ))}
      </g>
      {[-1, 1].map((s) => <Garis key={s} d={`M${s * 48 - 30} ${-60 + s * alis * 15 - (alis < 0 ? 8 : 0)} L${s * 48 + 30} ${-60 - s * alis * 15 - (alis < 0 ? 8 : 0)}`} w={12} />)}
      <Garis d="M-6 22 q8 12 16 2" w={6} />
      {mulut === "senyum" && <Garis d="M-32 58 Q0 90 32 58" />}
      {mulut === "datar" && <Garis d="M-28 66 H28" />}
      {mulut === "sedih" && <Garis d="M-30 76 Q0 48 30 76" />}
      {mulut === "lebar" && <><Garis d="M-42 52 H42 C40 88 20 106 0 106 C-20 106 -40 88 -42 52Z" isi="#5a1220" w={7} /><path d="M-24 92 Q0 74 24 92 Q12 102 0 102 Q-12 102 -24 92Z" fill="#f2707a" /><path d="M-37 56 H37 V66 H-35Z" fill="#fff" /></>}
      {mulut === "teriak" && <><ellipse cx={0} cy={70} rx={46} ry={44} fill="#5a1220" stroke={INK} strokeWidth={7} /><path d="M-32 94 Q0 66 32 94 Q18 109 0 109 Q-18 109 -32 94Z" fill="#f2707a" /><path d="M-33 42 Q0 24 33 42 L30 48 H-30Z" fill="#fff" /></>}
      {kumis && <Garis d="M0 34 C-20 22 -58 28 -66 48 C-40 52 -16 50 0 42 C16 50 40 52 66 48 C58 28 20 22 0 34Z" isi={INK} w={3} />}
    </>
  );
}

function Badan({ baju, motif }: { baju: string; motif?: Spek["motif"] }) {
  const b = "M-182 340 C-182 178 -112 128 0 128 C112 128 182 178 182 340Z";
  return (
    <>
      <Garis d={b} isi={motif === "dokter" ? "#fff" : baju} />
      {motif === "jas" && <><Garis d="M-52 134 L0 210 L52 134Z" isi="#fff" /><Garis d="M-16 178 H16 L27 300 L0 336 L-27 300Z" isi="#e5484d" w={7} /><Garis d="M-52 134 L-86 230 L-22 336 M52 134 L86 230 L22 336" w={7} /></>}
      {motif === "rompi" && <><Garis d="M-88 146 L-72 334 M88 146 L72 334" c="#ffe066" w={26} /><Garis d="M-168 280 H168" c="#ffe066" w={24} /><Garis d={b} /></>}
      {motif === "kerah" && <Garis d="M-48 132 L0 186 L48 132" isi="#fff" w={7} />}
      {motif === "celemek" && <><Garis d="M-74 336 V212 H74 V336" isi="#fffdf8" w={7} /><Garis d="M-74 212 L-60 140 M74 212 L60 140" w={7} /><Garis d="M-34 262 H34 V336 H-34Z" w={6} /></>}
      {motif === "dokter" && <><Garis d="M-46 132 L0 214 L46 132Z" isi={baju} w={7} /><Garis d="M0 214 V336 M46 132 L74 214 L0 250 M-46 132 L-74 214 L0 250" w={7} /></>}
      {motif === "hoodie" && <><Garis d="M-84 144 C-60 212 60 212 84 144 C60 176 -60 176 -84 144Z" isi={baju} w={7} /><Garis d="M-26 194 V244 M26 194 V244" c="#fff" w={8} /><Garis d="M-70 336 L-52 276 H52 L70 336" w={7} /></>}
      {motif === "toga" && <><Garis d="M-54 134 L0 226 L54 134Z" isi="#fff" w={7} /><Garis d="M-62 140 L-24 336 M62 140 L24 336" c="#ffc53d" w={18} /></>}
    </>
  );
}

const KEPALA = "M-120 -6 C-120 -100 -70 -140 0 -140 C70 -140 120 -100 120 -6 C120 88 66 134 0 134 C-66 134 -120 88 -120 -6Z";

export function Orang({ spek: s, mulut, alis, lelah }: { spek: Spek; mulut?: Mulut; alis?: number; lelah?: number }) {
  const kulit = KULIT[s.kulit ?? "terang"], r = s.warnaRambut ?? HITAM, t = s.warnaTopi ?? "#ffc53d";
  const telinga = s.rambut !== "hijab" && s.rambut !== "panjang" && s.rambut !== "cepol";
  return (
    <>
      {s.rambut === "panjang" && <Garis d="M-136 170 C-176 40 -150 -158 0 -158 C150 -158 176 40 136 170 C90 200 -90 200 -136 170Z" isi={r} />}
      {s.rambut === "cepol" && <><ellipse cx={0} cy={-174} rx={52} ry={46} fill={r} stroke={INK} strokeWidth={8} /><Garis d="M-134 44 C-160 -110 -80 -158 0 -158 C80 -158 160 -110 134 44 L118 104 H-118Z" isi={r} /></>}
      {s.rambut === "kuncir" && <Garis d="M96 -110 C190 -150 214 -30 172 60 C160 20 140 -10 112 -20Z" isi={r} />}
      {s.rambut === "keriting" && !s.topi && [[-110, -70], [-72, -122], [0, -146], [72, -122], [110, -70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={46} fill={r} stroke={INK} strokeWidth={8} />)}
      <Badan baju={s.baju} motif={s.motif} />
      {s.rambut === "hijab" && <Garis d="M0 -172 C-110 -172 -152 -90 -146 10 C-142 90 -170 150 -150 214 C-90 262 90 262 150 214 C170 150 142 90 146 10 C152 -90 110 -172 0 -172Z" isi={s.warnaRambut ?? "#f06595"} />}
      {telinga && [-124, 124].map((x) => <ellipse key={x} cx={x} cy={8} rx={23} ry={31} fill={kulit} stroke={INK} strokeWidth={8} />)}
      {s.rambut === "hijab"
        ? <><Garis d="M-104 -30 C-104 84 -58 122 0 122 C58 122 104 84 104 -30 C98 -124 -98 -124 -104 -30Z" isi={kulit} /><path d="M-96 132 C-40 178 40 178 96 132 M-60 194 C-10 216 70 206 110 172" fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={7} strokeLinecap="round" /></>
        : <Garis d={KEPALA} isi={kulit} />}
      {s.rambut === "botak" && <><Garis d="M-124 -14 C-148 -80 -126 -110 -98 -114 C-106 -78 -108 -48 -108 -14Z M124 -14 C148 -80 126 -110 98 -114 C106 -78 108 -48 108 -14Z" isi={INK} w={4} /><Garis d="M-18 -136 C-28 -182 12 -182 6 -150 M4 -140 C10 -176 40 -172 34 -142" w={6} /></>}
      {s.rambut === "cepak" && !s.topi && <Garis d="M-122 -30 C-134 -130 -62 -174 20 -166 C96 -160 134 -106 122 -30 C108 -70 96 -88 78 -98 C30 -74 -40 -76 -86 -96 C-104 -80 -112 -60 -122 -30Z" isi={r} />}
      {s.rambut === "keriting" && !s.topi && [[-62, -108], [0, -122], [62, -108]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={32} fill={r} />)}
      {(s.rambut === "panjang" || s.rambut === "cepol" || s.rambut === "kuncir") && <Garis d="M-120 -8 C-126 -124 -64 -152 0 -152 C70 -152 126 -120 120 -8 C104 -58 66 -92 18 -104 C-20 -76 -84 -66 -120 -8Z" isi={r} w={6} />}
      <Wajah mulut={mulut ?? s.mulut} alis={alis ?? s.alis} lelah={lelah ?? s.lelah} kulit={kulit} kumis={s.kumis} />
      {s.kacamata === "bulat" && <><rect x={-90} y={-46} width={82} height={76} rx={26} fill="none" stroke={INK} strokeWidth={8} /><rect x={8} y={-46} width={82} height={76} rx={26} fill="none" stroke={INK} strokeWidth={8} /><Garis d="M-8 -14 H8" /></>}
      {s.kacamata === "hitam" && <><Garis d="M-92 -36 H-8 Q-10 24 -48 24 Q-88 24 -92 -36Z M92 -36 H8 Q10 24 48 24 Q88 24 92 -36Z M-8 -30 H8" isi={INK} w={7} /><Garis d="M-76 -20 h18 M24 -20 h18" c="#fff" w={6} /></>}
      {s.anting && [-122, 122].map((x) => <circle key={x} cx={x} cy={50} r={10} fill="#ffc53d" stroke={INK} strokeWidth={5} />)}
      {s.headset && <><Garis d="M-132 0 C-140 -190 140 -190 132 0" w={22} /><rect x={-158} y={-24} width={46} height={72} rx={18} fill="#e5484d" stroke={INK} strokeWidth={8} /><rect x={112} y={-24} width={46} height={72} rx={18} fill="#e5484d" stroke={INK} strokeWidth={8} /><Garis d="M-134 48 C-130 96 -90 98 -58 88" w={9} /><circle cx={-54} cy={86} r={11} fill={INK} /></>}
      {s.stetoskop && <><Garis d="M-70 146 C-70 250 40 250 40 200 M70 146 C70 180 60 190 40 200" w={9} /><circle cx={-28} cy={236} r={20} fill="#a9b4c4" stroke={INK} strokeWidth={7} /></>}
      {s.topi === "helm" && <><Garis d="M-128 -66 C-128 -190 128 -190 128 -66Z" isi={t} /><Garis d="M-24 -154 Q0 -168 24 -154 L20 -68 H-20Z" isi="#ffe08a" w={6} /><Garis d="M-156 -66 H156" w={28} /><Garis d="M-154 -66 H154" c={t} w={13} /></>}
      {s.topi === "koki" && <><Garis d="M-104 -84 C-190 -120 -160 -236 -84 -214 C-60 -276 60 -276 84 -214 C160 -236 190 -120 104 -84Z" isi="#fffdf8" /><Garis d="M-108 -70 H108 V-110 H-108Z" isi="#fffdf8" /></>}
      {s.topi === "topi" && <><Garis d="M-126 -64 C-130 -186 130 -186 126 -64Z" isi={t} /><Garis d="M-130 -64 C-60 -98 120 -98 196 -58 C150 -40 -60 -48 -130 -64Z" isi={t} /><circle cx={0} cy={-156} r={10} fill={INK} /></>}
      {s.topi === "toga" && <><Garis d="M-104 -72 V-120 H104 V-72 C60 -96 -60 -96 -104 -72Z" isi={INK} /><Garis d="M0 -206 L184 -138 L0 -84 L-184 -138Z" isi="#1f3a63" /><Garis d="M0 -144 L142 -122 V-54" c="#ffc53d" w={8} /><circle cx={142} cy={-46} r={13} fill="#ffc53d" stroke={INK} strokeWidth={5} /></>}
      {s.topi === "peci" && <Garis d="M-114 -66 C-116 -120 -106 -166 -92 -180 C-30 -200 50 -198 98 -174 C110 -150 116 -120 114 -66 C50 -92 -50 -92 -114 -66Z" isi={INK} />}
      {s.topi === "rimba" && <><Garis d="M-96 -70 C-104 -190 104 -190 96 -70Z" isi={t} /><Garis d="M-190 -52 C-120 -104 120 -104 190 -52 C120 -34 -120 -34 -190 -52Z" isi={t} /><Garis d="M-98 -92 C-40 -108 40 -108 98 -92" c="#e5484d" w={16} /></>}
      {s.topi === "tanjak" && <><Garis d="M-126 -60 C-132 -150 -70 -176 -20 -176 L86 -276 C82 -226 96 -196 122 -160 C132 -130 130 -96 126 -60 C50 -90 -50 -90 -126 -60Z" isi={s.warnaTopi ?? "#0f766e"} /><Garis d="M-20 -176 C22 -166 70 -170 122 -160 M-104 -132 C-50 -110 50 -112 124 -134" w={6} /><path d="M-128 -76 C-50 -106 50 -106 128 -76" fill="none" stroke="#ffc53d" strokeWidth={14} strokeLinecap="round" /><path d="M-128 -60 C-50 -90 50 -90 128 -60" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></>}
    </>
  );
}

export const MASKOT: Spek = { kulit: "sawo", baju: "#f7f4ec", motif: "hoodie", topi: "tanjak", warnaTopi: "#e5484d", mulut: "lebar" };
export const BOS: Spek = { baju: "#33507a", motif: "jas", rambut: "botak", kumis: true, mulut: "lebar" };
export const GUDANG: Spek = { kulit: "sawo", baju: "#ff7a45", motif: "rompi", topi: "helm", mulut: "senyum" };
export const SALES: Spek = { baju: "#7950f2", rambut: "hijab", mulut: "lebar" };
export const ADMIN: Spek = { baju: "#22b573", motif: "kerah", rambut: "cepol", warnaRambut: COKLAT, kacamata: "bulat", lelah: 0.42, mulut: "datar" };

/** Satu tokoh untuk tiap layanan. Layanan baru dari CMS yang belum punya tokoh memakai maskot. */
const TOKOH: Record<string, [Spek, string]> = {
  "Website Company Profile & Landing Page": [{ kulit: "sawo", baju: "#e5484d", motif: "jas", rambut: "kuncir", warnaRambut: COKLAT, anting: true, mulut: "lebar" }, "#74c0fc"],
  "Toko Online & Katalog Produk": [{ baju: "#ff7a45", motif: "celemek", rambut: "hijab", warnaRambut: "#0f766e", mulut: "lebar" }, "#ffc53d"],
  "Aplikasi Android Custom": [{ kulit: "gelap", baju: "#22b573", motif: "hoodie", rambut: "keriting", mulut: "senyum" }, "#b197fc"],
  "ERP": [BOS, "#ff9d76"],
  "Sistem Internal Perusahaan": [GUDANG, "#2dd4bf"],
  "CRM": [{ baju: "#4dabf7", motif: "kerah", rambut: "panjang", warnaRambut: COKLAT, headset: true, mulut: "lebar" }, "#faa2c1"],
  "Absensi & Penggajian": [ADMIN, "#c9d6e6"],
  "Aplikasi Kasir (POS) & Stok": [{ kulit: "sawo", baju: "#e5484d", motif: "celemek", topi: "topi", warnaTopi: "#e5484d", mulut: "senyum" }, "#8ce99a"],
  "Restoran & Kafe": [{ baju: "#fffdf8", motif: "kerah", topi: "koki", kumis: true, mulut: "senyum" }, "#ff8787"],
  "Laundry": [{ kulit: "sawo", baju: "#fffdf8", motif: "celemek", rambut: "hijab", warnaRambut: "#b197fc", mulut: "senyum" }, "#99e9f2"],
  "Bengkel & Servis": [{ kulit: "gelap", baju: "#33507a", motif: "kerah", topi: "topi", warnaTopi: "#4dabf7", kumis: true, mulut: "lebar" }, "#ffc53d"],
  "Booking & Reservasi": [{ baju: "#2dd4bf", topi: "rimba", warnaTopi: "#f2cf9b", kacamata: "hitam", mulut: "lebar" }, "#ff9d76"],
  "Kos, Kontrakan & Properti": [{ kulit: "sawo", baju: "#0f766e", motif: "kerah", topi: "peci", kumis: true, mulut: "senyum" }, "#ffe066"],
  "Klinik": [{ baju: "#2dd4bf", motif: "dokter", rambut: "cepak", stetoskop: true, kacamata: "bulat", mulut: "senyum" }, "#74c0fc"],
  "Sekolah, Kursus & Organisasi": [{ kulit: "gelap", baju: INK, motif: "toga", rambut: "panjang", topi: "toga", mulut: "lebar" }, "#faa2c1"],
  "Sistem Custom": [MASKOT, "#2dd4bf"],
};
export const tokohLayanan = (judul: string) => TOKOH[judul] ?? TOKOH["Sistem Custom"];
