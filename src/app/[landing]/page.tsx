import { Check, Plus } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MataMengikuti } from "@/components/kartun/hidup";
import { BOS, Orang, tokohLayanan } from "@/components/kartun/orang";
import { Float, Motion, Reveal, RiseTitle } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { ldJson, ORG_ID } from "@/lib/brand";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { LANDINGS } from "@/lib/landings";
import { waLink } from "@/lib/links";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LANDINGS.map((l) => ({ landing: l.slug }));

type Props = { params: Promise<{ landing: string }> };
const find = async (params: Props["params"]) => {
  const { landing } = await params;
  return LANDINGS.find((l) => l.slug === landing) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await find(params);
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: `/${l.slug}` },
    openGraph: { title: l.title, description: l.description, url: `/${l.slug}`, siteName: "Tanjakode", locale: "id_ID", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tanjakode, saatnya menanjak" }] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LandingPage({ params }: Props) {
  const l = await find(params);
  const { settings: s, projects } = await getContent();
  const wa = waLink(s.whatsapp, `${s.whatsapp_text}${l.wa}`);
  const work = projects.filter((p) => l.work.includes(p.title));
  const others = LANDINGS.filter((x) => x.slug !== l.slug);
  const [spek, warna] = l.service ? tokohLayanan(l.service) : l.slug === "digitalisasi-proses-bisnis" ? [BOS, "#ffc53d"] as const : tokohLayanan(l.slug.includes("website") ? "Website Company Profile & Landing Page" : "Aplikasi Android Custom");
  const jsonLd = [{
    "@context": "https://schema.org", "@type": "Service", name: l.name, serviceType: l.name, description: l.description, url: `${SITE_URL}/${l.slug}`,
    areaServed: ["Batam", "Pekanbaru"], provider: { "@type": "ProfessionalService", "@id": ORG_ID, name: "Tanjakode", url: `${SITE_URL}/`, telephone: `+${s.whatsapp}`, image: `${SITE_URL}/og.png` },
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Tanjakode", item: SITE_URL }, { "@type": "ListItem", position: 2, name: l.name, item: `${SITE_URL}/${l.slug}` }],
  }];
  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(jsonLd)} />
      <MataMengikuti />
      <Header whatsapp={wa} />
      <main id="atas">
        <section className="overflow-hidden border-b-[3px] border-navy pt-[75px]" style={{ background: warna }}>
          <div className="wrap grid items-end gap-x-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="pb-6 pt-14 lg:py-24">
            <RiseTitle text={l.heading} className="max-w-4xl text-[clamp(2.4rem,4.9vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.04em]" />
            <Float delay={0.45} from={24}>
              <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-navy">{l.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Tanya lewat WhatsApp</a>
                <a href="/#kontak" className="btn btn-paper">Isi formulir</a>
              </div>
            </Float>
            </div>
            <svg viewBox="-215 -285 430 540" data-tokoh className="mx-auto block w-[62%] max-w-[420px] lg:w-full" aria-hidden="true"><g className="ayun" style={{ animationDuration: "1.2s" }}><Orang spek={spek} /></g></svg>
          </div>
        </section>
        {l.pains && (
          <section className="border-b border-line">
            <div className="wrap grid gap-8 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-16">
              <h2 className="text-2xl font-extrabold tracking-tight">Cocok kalau Anda mengalami ini</h2>
              <ul className="space-y-3 text-lg">
                {l.pains.map((x) => <li key={x} className="border-l-2 border-teal pl-5">{x}</li>)}
              </ul>
            </div>
          </section>
        )}
        <section className="py-20 lg:py-28">
          <div className="wrap">
            <Reveal><h2 className="title">{l.offerTitle}</h2></Reveal>
            <ul className="mt-12 grid gap-x-12 border-t-2 border-navy md:grid-cols-2">
              {l.offers.map(([name, text]) => (
                <li key={name} className="border-b border-line py-6">
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {work.length > 0 && (
          <section className="pb-20 lg:pb-28">
            <div className="wrap">
              <Reveal><h2 className="title mb-12">Contoh yang pernah kami bangun</h2></Reveal>
              <div className="space-y-6">{work.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</div>
            </div>
          </section>
        )}
        <section className="border-t border-line py-20 lg:py-28">
          <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">{l.prepTitle}</h2>
              <ul className="mt-6 space-y-3">
                {l.prep.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal" strokeWidth={2.5} />{x}</li>)}
              </ul>
              <p className="mt-6 text-muted">Belum lengkap juga tidak masalah.</p>
            </div>
            <div className="border-t-2 border-navy">
              {l.faqs.map(([q, a]) => (
                <details key={q} name="faq" className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-head text-lg font-bold text-navy [&::-webkit-details-marker]:hidden">
                    {q}<Plus aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-teal transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl pb-7 leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="on-dark bg-navy pt-20 lg:pt-28">
          <div className="wrap">
            <h2 className="title max-w-3xl !text-ivory">Ceritakan kebutuhan Anda, kami bantu pilihkan.</h2>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-bright">Tanya lewat WhatsApp</a>
            </div>
            <nav aria-label="Layanan lain" className="mt-20">
              <h2 className="text-lg font-bold !text-ivory">Layanan lain</h2>
              <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((x) => <li key={x.slug}><a href={`/${x.slug}`} className="inline-block py-2 text-muted-dark hover:text-ivory">{x.name}</a></li>)}
              </ul>
            </nav>
          </div>
          <Footer settings={s} />
        </section>
      </main>
    </Motion>
  );
}
