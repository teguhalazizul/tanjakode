"use client";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [["Layanan", "#layanan"], ["Portofolio", "#portofolio"], ["Cara kerja", "#cara-kerja"], ["Tanya jawab", "#tanya-jawab"]];

export function Header({ whatsapp }: { whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);
  return (
    <header className={`on-dark fixed inset-x-0 top-0 z-50 border-b bg-navy transition-colors duration-300 ${scrolled || open ? "border-navy-line" : "border-transparent"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#atas" aria-label="Tanjakode, ke atas halaman" onClick={() => setOpen(false)}>
          <Image src="/brand/tanjakode-lockup-reverse.svg" alt="Tanjakode" width={168} height={36} unoptimized preload className="h-9 w-auto" />
        </a>
        <nav aria-label="Menu utama" className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="py-2 text-[15px] text-muted-dark transition-colors hover:text-ivory">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-bright hidden !min-h-11 sm:inline-flex">Chat WhatsApp</a>
          <button type="button" className="grid size-11 place-items-center text-ivory lg:hidden" aria-expanded={open} aria-controls="menu-hp" aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav id="menu-hp" aria-label="Menu HP" hidden={!open} className="border-t border-navy-line lg:hidden">
        <div className="wrap flex flex-col py-4">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 font-head text-xl font-bold text-ivory">{label}</a>
          ))}
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-bright mt-4 sm:hidden">Chat WhatsApp</a>
        </div>
      </nav>
    </header>
  );
}
