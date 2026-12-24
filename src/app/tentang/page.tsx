import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MataMengikuti } from "@/components/kartun/hidup";
import { MASKOT, Orang } from "@/components/kartun/orang";
import { Float, Motion, Reveal, RiseTitle } from "@/components/motion";
import { brandGraph, ldJson, ORG_ID } from "@/lib/brand";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { handle, socialLinks, waDisplay, waLink } from "@/lib/links";

export const revalidate = 3600;

const title = "Tentang Tanjakode | Software House Batam & Pekanbaru";
const description = "Tanjakode adalah Software House di Batam & Pekanbaru. Kenali arti nama Tanjakode dan temukan akun resminya di Instagram, TikTok, YouTube, dan LinkedIn.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tentang" },
  openGraph: { title, description, url: "/tentang", siteName: "Tanjakode", locale: "id_ID", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tanjakode, saatnya menanjak" }] },
  twitter: { card: "summary_large_image" },
};

export default async function About() {
  const { settings: s } = await getContent();
  const wa = waLink(s.whatsapp, `${s.whatsapp_text}layanan Anda.`);
  const accounts = [
    ["Website", SITE_URL, SITE_URL.replace("https://", "")],
    ...socialLinks(s).map(([label, url]) => [label, url, handle(url)]),
    ["WhatsApp", wa, waDisplay(s.whatsapp)],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...brandGraph(s),
      { "@type": "AboutPage", url: `${SITE_URL}/tentang`, name: title, description, inLanguage: "id", about: { "@id": ORG_ID } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Tanjakode", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Tentang", item: `${SITE_URL}/tentang` }] },
    ],
  };
  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(jsonLd)} />
      <MataMengikuti />
      <Header whatsapp={wa} />
      <main id="atas">
        <section className="overflow-hidden border-b-[3px] border-navy bg-bright pt-[75px]">
          <div className="wrap grid items-end gap-x-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="pb-6 pt-14 lg:py-24">
            <RiseTitle text="Tentang Tanjakode" className="max-w-4xl text-[clamp(2.4rem,5.6vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em]" />
            <Float delay={0.45} from={24}>
              <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-navy">Tanjakode adalah Software House di Batam &amp; Pekanbaru. Kami membangun website, aplikasi Android, ERP, CRM, aplikasi kasir, dan sistem custom untuk usaha yang ingin prosesnya lebih rapi.</p>
            </Float>
            </div>
            <svg viewBox="-215 -285 430 540" data-tokoh className="mx-auto block w-[62%] max-w-[420px] lg:w-full" aria-hidden="true"><g className="ayun" style={{ animationDuration: "1.2s" }}><Orang spek={MASKOT} /></g></svg>
          </div>
        </section>
        <section className="py-20 lg:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Reveal><h2 className="title">Dari tanjak, jadi menanjak</h2></Reveal>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
              <p>Nama Tanjakode gabungan dua kata. Tanjak adalah ikat kepala tradisional Melayu yang puncaknya runcing ke atas. Kode adalah pekerjaan kami.</p>
              <p>Dari tanjak menjadi menanjak, artinya naik. Itu yang kami inginkan untuk usaha Anda, dan itu juga arti tanda ^ pada tagline kami: saatnya menanjak.</p>
              <a href="/#layanan" className="btn btn-ghost mt-3">Lihat layanan Tanjakode</a>
            </div>
          </div>
        </section>
        <section className="border-t border-line py-20 lg:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Reveal>
              <h2 className="title">Akun resmi Tanjakode</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-muted">Hanya akun di daftar ini yang kami kelola.</p>
            </Reveal>
            <ul className="border-t-2 border-navy">
              {accounts.map(([label, url, name]) => (
                <li key={label} className="border-b border-line">
                  <a href={url} rel="me" className="group flex items-center gap-4 py-5">
                    <span className="flex-1 sm:flex sm:items-baseline">
                      <span className="block w-40 font-head text-lg font-bold text-navy group-hover:text-teal">{label}</span>
                      <span className="block break-all text-muted">{name}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-teal" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="on-dark bg-navy pt-20 lg:pt-28">
          <div className="wrap">
            <h2 className="title max-w-3xl !text-ivory">Ceritakan kebutuhan Anda, kami bantu pilihkan.</h2>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-bright mt-9">Tanya lewat WhatsApp</a>
          </div>
          <Footer settings={s} />
        </section>
      </main>
    </Motion>
  );
}
