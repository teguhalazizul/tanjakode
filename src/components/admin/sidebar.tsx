"use client";
import { Briefcase, Building2, ExternalLink, House, Layers, LogOut, Mail, MessageCircleQuestion, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/admin/actions";

const LINKS = [
  ["/admin", "Ringkasan", House], ["/admin/pesan", "Pesan masuk", Mail], ["/admin/layanan", "Layanan", Layers], ["/admin/portofolio", "Portofolio", Briefcase],
  ["/admin/klien", "Klien", Building2], ["/admin/faq", "Tanya jawab", MessageCircleQuestion], ["/admin/pengaturan", "Pengaturan", Settings],
] as const;

export function Sidebar({ unread, email }: { unread: number; email: string }) {
  const path = usePathname();
  return (
    <aside className="on-dark flex flex-col bg-navy text-ivory lg:sticky lg:top-0 lg:h-svh">
      <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-5 lg:pb-8 lg:pt-8">
        <Image src="/brand/tanjakode-lockup-reverse.svg" alt="Tanjakode" width={150} height={32} unoptimized className="h-8 w-auto" />
        <form action={signOut} className="lg:hidden"><button aria-label="Keluar" className="grid size-11 place-items-center text-muted-dark"><LogOut className="size-5" /></button></form>
      </div>
      <nav aria-label="Menu dashboard" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
        {LINKS.map(([href, label, Icon]) => {
          const active = path === href;
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}
              className={`flex min-h-11 shrink-0 items-center gap-3 rounded-md px-3 text-[15px] transition-colors ${active ? "bg-navy-2 font-semibold text-bright" : "text-muted-dark hover:text-ivory"}`}>
              <Icon className="size-5 shrink-0" strokeWidth={1.75} />{label}
              {href === "/admin/pesan" && unread > 0 && <span className="ml-auto rounded bg-bright px-1.5 py-0.5 text-xs font-bold text-navy" aria-label={`${unread} belum dibaca`}>{unread}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto hidden space-y-1 border-t border-navy-line p-3 lg:block">
        <a href="/" target="_blank" className="flex min-h-11 items-center gap-3 rounded-md px-3 text-[15px] text-muted-dark hover:text-ivory"><ExternalLink className="size-5" strokeWidth={1.75} />Lihat website</a>
        <form action={signOut}><button className="flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-[15px] text-muted-dark hover:text-ivory"><LogOut className="size-5" strokeWidth={1.75} />Keluar</button></form>
        <p className="truncate px-3 pb-1 text-xs text-muted-dark" title={email}>{email}</p>
      </div>
    </aside>
  );
}
