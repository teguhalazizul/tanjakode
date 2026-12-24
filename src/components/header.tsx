"use client";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [["Layanan", "/#layanan"], ["Portofolio", "/#portofolio"], ["Cara kerja", "/#cara-kerja"], ["Tanya jawab", "/#tanya-jawab"]];

export function Header({ whatsapp }: { whatsapp: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className={"fixed inset-x-0 top-0 z-50 border-b-[3px] border-navy bg-ivory"}>
      <div className="wrap !max-w-[max(1240px,82vw)] flex h-[72px] items-center justify-between gap-6">
        <a href="/#atas" aria-label="Tanjakode, beranda" onClick={() => setOpen(false)}>
          <Image src="/brand/tanjakode-lockup.svg" alt="Tanjakode" width={160} height={36} unoptimized preload className="h-9 w-auto" />
        </a>
        <nav aria-label="Menu utama" className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="py-2 text-[15px] font-semibold text-navy decoration-bright decoration-[3px] underline-offset-8 hover:underline">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ink hidden !min-h-11 sm:inline-flex">Chat WhatsApp</a>
          <button type="button" className="grid size-11 place-items-center text-navy lg:hidden" aria-expanded={open} aria-controls="menu-hp" aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav id="menu-hp" aria-label="Menu HP" hidden={!open} className="border-t border-line lg:hidden">
        <div className="wrap flex flex-col py-4">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 font-head text-xl font-bold text-navy">{label}</a>
          ))}
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-4 sm:hidden">Chat WhatsApp</a>
        </div>
      </nav>
    </header>
  );
}
