import Image from "next/image";
import { MAIN_LANDINGS } from "@/lib/landings";
import { socialLinks } from "@/lib/links";
import type { Settings } from "@/lib/types";

export function Footer({ settings }: { settings: Settings }) {
  const socials = socialLinks(settings);
  return (
    <footer className="wrap mt-24 flex flex-col gap-8 border-t border-navy-line py-10 md:flex-row md:items-center md:justify-between">
      <div className="shrink-0">
        <Image src="/brand/tanjakode-lockup-reverse.svg" alt="Tanjakode" width={150} height={32} unoptimized className="h-8 w-auto" />
        <p className="mt-3 font-mono text-sm font-medium text-bright">^ saatnya menanjak</p>
      </div>
      <div className="flex flex-col gap-y-1">
      <ul className="flex flex-wrap gap-x-7 gap-y-2">
        <li><a href="/tentang" className="inline-block py-2 text-muted-dark hover:text-ivory">Tentang Tanjakode</a></li>
        {MAIN_LANDINGS.map((l) => <li key={l.slug}><a href={`/${l.slug}`} className="inline-block py-2 text-muted-dark hover:text-ivory">{l.name}</a></li>)}
      </ul>
      <ul className="flex flex-wrap gap-x-7 gap-y-2">
        {socials.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="me noopener noreferrer" className="inline-block py-2 text-muted-dark hover:text-ivory">{label}</a></li>)}
      </ul>
      </div>
      <p className="whitespace-nowrap text-sm text-muted-dark">© {new Date().getFullYear()} Tanjakode</p>
    </footer>
  );
}
