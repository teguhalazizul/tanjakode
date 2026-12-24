import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MataMengikuti } from "@/components/kartun/hidup";
import { ADMIN, BOS, GUDANG, MASKOT, Orang, SALES, tokohLayanan } from "@/components/kartun/orang";
import { StokBerapa } from "@/components/kartun/stok";
import { Tanjakan } from "@/components/kartun/tanjakan";
import { Float, Motion, Reveal, RiseTitle, ScrollLine } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { brandGraph, ldJson } from "@/lib/brand";
import { getContent } from "@/lib/content";
import { landingFor, MAIN_LANDINGS } from "@/lib/landings";
import { waDisplay, waLink } from "@/lib/links";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings: s } = await getContent();
  return {
    title: s.seo_title,
    description: s.seo_description,
    alternates: { canonical: "/" },
    openGraph: { title: s.seo_title, description: s.seo_description, url: "/", siteName: "Tanjakode", locale: "id_ID", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tanjakode, saatnya menanjak" }] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Home() {
  const { settings: s, services, projects, clients, faqs } = await getContent();
  const wa = waLink(s.whatsapp, `${s.whatsapp_text}layanan Anda.`);
  const jsonLd = { "@context": "https://schema.org", "@graph": brandGraph(s, services) };

  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(jsonLd)} />
      <MataMengikuti />
      <Header whatsapp={wa} />
      <main id="atas">
        <section className="relative overflow-hidden bg-bright pt-[75px] lg:min-h-[max(700px,min(100svh,56vw))]">
          <div className="wrap !max-w-[max(1240px,82vw)] pointer-events-none relative z-10 pb-4 pt-10 lg:pt-[clamp(2.25rem,4vw,5rem)]">
            <RiseTitle text={s.hero_title} className="max-w-[11ch] text-[clamp(2.9rem,5.8vw,6.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] [word-spacing:0.06em] lg:max-w-[9.6ch]" />
            <Float delay={0.45} from={24} className="pointer-events-auto max-w-[33rem]">
              <p className="mt-5 text-[17px] font-medium leading-relaxed text-navy">{s.hero_text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#kontak" className="btn btn-ink">Ceritakan kebutuhan Anda</a>
                <a href="#portofolio" className="btn btn-paper">Lihat portofolio</a>
              </div>
            </Float>
          </div>
          <Tanjakan className="relative -ml-[76%] -mt-6 block h-auto w-[176%] max-w-none sm:-ml-[60%] sm:w-[160%] lg:absolute lg:inset-x-0 lg:bottom-0 lg:m-0 lg:w-full" />
        </section>

        <StokBerapa />

        {clients.length > 0 && (
          <section aria-labelledby="klien" className="border-b-[3px] border-navy bg-raised">
            <div className="wrap flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
              <h2 id="klien" className="text-2xl font-bold tracking-tight">Klien kami</h2>
              <ul className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap">
                {clients.map((c, i) => {
                  const logo = c.logo
                    ? <Image src={c.logo} alt={c.name} width={420} height={160} quality={88} className="h-auto max-h-[88px] w-auto max-w-[190px] object-contain" />
                    : <span className={`font-head text-xl font-bold ${c.background === "dark" ? "text-ivory" : "text-navy"}`}>{c.name}</span>;
                  const box = `flex h-[108px] w-full items-center justify-center rounded-lg px-4 sm:h-[124px] sm:w-[260px] sm:px-6 ${c.background === "dark" ? "bg-navy" : "border-[3px] border-navy bg-white"}`;
                  return (
                    <li key={c.id}>
                      <Reveal delay={i * 0.1}>
                        {c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className={box}>{logo}</a> : <div className={box}>{logo}</div>}
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <section id="layanan" className="py-24 lg:py-32">
          <div className="wrap">
            <Reveal className="mb-14 max-w-3xl lg:mb-20">
              <h2 className="title">Jasa pembuatan aplikasi, website, dan sistem untuk usaha Anda.</h2>
              <div className="mt-7 flex flex-wrap gap-3">
                {MAIN_LANDINGS.map((l) => <a key={l.slug} href={`/${l.slug}`} className="btn btn-paper">{l.name}</a>)}
              </div>
            </Reveal>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-12">
              {services.map((item) => {
                const page = landingFor(item.title);
                const link = page ? { href: `/${page.slug}` } : { href: waLink(s.whatsapp, `${s.whatsapp_text}${item.title}.`), target: "_blank", rel: "noopener noreferrer" };
                const [spek, warna] = tokohLayanan(item.title);
                return (
                  <li key={item.id}>
                    <a {...link} className="group block">
                      <span className="petak block" style={{ background: warna }}>
                        <svg viewBox="-262 -285 524 540" data-tokoh className="block w-full" aria-hidden="true"><Orang spek={spek} /></svg>
                      </span>
                      <span className="mt-4 block font-head text-[17px] font-extrabold leading-snug text-navy decoration-bright decoration-[3px] underline-offset-4 group-hover:underline sm:text-xl">{item.title}</span>
                      <span className="mt-1.5 block text-[15px] leading-relaxed text-muted sm:text-base">{item.description}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {projects.length > 0 && (
          <section id="portofolio" className="pb-24 lg:pb-32">
            <div className="wrap">
              <Reveal className="mb-12 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <h2 className="title">Sistem yang pernah kami bangun</h2>
                <p className="max-w-md leading-relaxed text-muted lg:justify-self-end">Tampilan di bawah ini asli dari sistemnya. Nama klien kami jaga, dan semua angka memakai data contoh.</p>
              </Reveal>
              <div className="space-y-6">
                {projects.map((p, i) => (
                  <ProjectCard key={p.id} project={p} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        {s.steps.length > 0 && (
          <section id="cara-kerja" className="overflow-hidden border-y-[3px] border-navy bg-[#ffc53d] py-24 lg:pb-28 lg:pt-32">
            <div className="wrap">
              <Reveal><h2 className="title max-w-xl">Naik selangkah demi selangkah.</h2></Reveal>
              <div className="relative mt-14 lg:mt-24">
                {s.steps.length === 4 && <ScrollLine />}
                <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                  {s.steps.map((step, i) => (
                    <li key={step.title} className="lg:pr-10 lg:pt-[var(--rise)]" style={{ "--rise": s.steps.length === 4 ? `${208 - i * 69}px` : "0px" } as React.CSSProperties}>
                      <Reveal delay={i * 0.12}>
                        <span aria-hidden="true" className="block size-5 rounded-full border-4 border-navy bg-raised" />
                        <h3 className="mt-5 text-2xl font-extrabold">{step.title}</h3>
                        <p className="mt-2 max-w-[17rem] font-medium leading-relaxed text-navy">{step.text}</p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section id="tanya-jawab" className="py-24 lg:py-32">
            <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <Reveal><h2 className="title lg:sticky lg:top-28">Yang sering ditanyakan</h2></Reveal>
              <div className="border-t-2 border-navy">
                {faqs.map((f) => (
                  <details key={f.id} name="faq" className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-head text-lg font-bold text-navy [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <Plus aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-teal transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="max-w-2xl whitespace-pre-line pb-7 leading-relaxed text-muted">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="kontak" className="on-dark bg-navy pt-24 lg:pt-32">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <Reveal>
                <h2 className="title !text-ivory">Punya proses yang masih manual? Ceritakan.</h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-[#cdd5e0]">Tulis singkat saja. Kami bantu pilihkan sistem yang cocok untuk usaha Anda.</p>
              </Reveal>
              <dl className="mt-10 space-y-5 text-ivory">
                <div><dt className="text-sm text-muted-dark">WhatsApp</dt><dd><a href={wa} target="_blank" rel="noopener noreferrer" className="font-head text-2xl font-bold hover:text-bright">{waDisplay(s.whatsapp)}</a></dd></div>
                {s.email && <div><dt className="text-sm text-muted-dark">Email</dt><dd><a href={`mailto:${s.email}`} className="text-lg hover:text-bright">{s.email}</a></dd></div>}
                {s.location && <div><dt className="text-sm text-muted-dark">Lokasi</dt><dd className="text-lg">{s.location}</dd></div>}
              </dl>
            </div>
            <div className="relative pt-[19%]">
              <div aria-hidden="true" className="absolute inset-x-[4%] top-0 flex">
                {[SALES, GUDANG, MASKOT, BOS, ADMIN].map((spek, k) => <svg key={k} viewBox="-205 -285 410 440" data-tokoh className="min-w-0 flex-1"><g className="ayun" style={{ animationDuration: "1.3s", animationDelay: `${k * -0.47}s` }}><Orang spek={spek} /></g></svg>)}
              </div>
              <div className="relative rounded-lg border-[3px] border-navy bg-ivory p-6 sm:p-10"><ContactForm services={services.map((x) => x.title)} whatsapp={wa} /></div>
            </div>
          </div>
          <Footer settings={s} />
        </section>
      </main>
    </Motion>
  );
}
