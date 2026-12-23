import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Browser, Phone } from "@/components/devices";
import { Header } from "@/components/header";
import { Climb, Float, Motion, Reveal, RiseTitle, ScrollLine } from "@/components/motion";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/env";
import { waDisplay, waLink } from "@/lib/links";
import type { Project, Service } from "@/lib/types";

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

function Stage({ project }: { project: Project }) {
  const shots = project.images.slice(0, 2);
  if (project.platform === "Android") {
    return (
      <div className="flex h-[380px] items-start justify-center gap-5 overflow-hidden px-6 pt-10 sm:h-[440px] lg:h-full">
        {shots.map((src, i) => (
          <Phone key={src} src={src} alt={`Tampilan ${project.title}, layar ${i + 1}`} className={`w-[46%] max-w-[230px] shrink-0 ${i ? "mt-14" : ""}`} />
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col justify-center gap-5 p-6 sm:p-9">
      {shots.map((src, i) => (
        <Browser key={src} src={src} alt={`Tampilan ${project.title}, layar ${i + 1}`} className={shots.length > 1 ? (i ? "ml-[8%] w-[92%] max-h-[230px]" : "w-[92%] max-h-[230px]") : ""} />
      ))}
    </div>
  );
}

export default async function Home() {
  const { settings: s, services, projects, clients, faqs } = await getContent();
  const wa = waLink(s.whatsapp, `${s.whatsapp_text}layanan Anda.`);
  const groups = services.reduce<{ name: string; items: (Service & { n: number })[] }[]>((all, item, i) => {
    const group = all.find((g) => g.name === item.group_name);
    if (group) group.items.push({ ...item, n: i + 1 });
    else all.push({ name: item.group_name, items: [{ ...item, n: i + 1 }] });
    return all;
  }, []);
  const web = projects.filter((p) => p.platform !== "Android" && p.images[0]).at(-1);
  const app = projects.find((p) => p.platform === "Android" && p.images[0]);
  const socials = [["Instagram", s.instagram], ["TikTok", s.tiktok], ["YouTube", s.youtube], ["LinkedIn", s.linkedin]].filter(([, url]) => url);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "ProfessionalService", name: "Tanjakode", url: SITE_URL, logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/og.png`, description: s.seo_description, telephone: `+${s.whatsapp}`, areaServed: s.location, sameAs: socials.map(([, url]) => url),
  };

  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header whatsapp={wa} />
      <main id="atas">
        <section className="on-dark relative overflow-hidden bg-navy pt-[72px]">
          <Climb className="absolute inset-x-0 bottom-0 h-auto w-full overflow-visible" />
          <div className="wrap relative grid items-center gap-12 pb-20 pt-14 lg:min-h-[min(820px,calc(100svh-72px))] lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:py-16">
            <div>
              <RiseTitle text={s.hero_title} className="text-[clamp(2.75rem,6.4vw,5.1rem)] font-extrabold leading-[1.02] tracking-[-0.04em] !text-ivory" />
              <Float delay={0.45} from={24}>
                <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-[#cdd5e0]">{s.hero_text}</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#kontak" className="btn btn-bright">Ceritakan kebutuhan Anda</a>
                  <a href="#portofolio" className="btn btn-ghost-dark bg-navy">Lihat portofolio</a>
                </div>
              </Float>
            </div>
            <div className="relative mx-auto w-full max-w-[600px] pb-10 lg:pb-0">
              {web && <Float delay={0.35}><Browser src={web.images[0]} alt={`Tampilan ${web.title}`} priority className="w-[94%]" /></Float>}
              {app && <Float delay={0.6} from={110} className="absolute -bottom-2 right-0 w-[31%] lg:-bottom-20"><Phone src={app.images[0]} alt={`Tampilan ${app.title}`} priority /></Float>}
            </div>
          </div>
        </section>

        {clients.length > 0 && (
          <section aria-labelledby="klien" className="border-b border-line">
            <div className="wrap flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
              <h2 id="klien" className="text-2xl font-bold tracking-tight">Klien kami</h2>
              <ul className="flex flex-wrap gap-4">
                {clients.map((c, i) => {
                  const logo = c.logo
                    ? <Image src={c.logo} alt={c.name} width={420} height={160} quality={88} className="h-auto max-h-[88px] w-auto max-w-[190px] object-contain" />
                    : <span className={`font-head text-xl font-bold ${c.background === "dark" ? "text-ivory" : "text-navy"}`}>{c.name}</span>;
                  const box = `flex h-[124px] w-[260px] max-w-full items-center justify-center rounded-lg px-6 ${c.background === "dark" ? "bg-navy" : "border border-line bg-white"}`;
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
              <h2 className="title">{services.length} layanan, dari website sampai sistem yang dibuat khusus.</h2>
            </Reveal>
            {groups.map((group) => (
              <div key={group.name} className="grid gap-x-12 gap-y-4 border-t-2 border-navy py-8 lg:grid-cols-[260px_1fr] lg:py-10">
                <h3 className="text-xl font-bold lg:sticky lg:top-28 lg:self-start">{group.name}</h3>
                <ul className="grid gap-x-10 md:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item.id} className="border-b border-line last:border-0 md:[&:nth-last-child(2):nth-child(odd)]:border-0">
                      <a href={waLink(s.whatsapp, `${s.whatsapp_text}${item.title}.`)} target="_blank" rel="noopener noreferrer" className="group flex h-full gap-4 py-5">
                        <span className="pt-1 font-mono text-sm font-medium text-teal">{String(item.n).padStart(2, "0")}</span>
                        <span className="flex-1">
                          <span className="block font-head text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal">{item.title}</span>
                          <span className="mt-1 block leading-relaxed text-muted">{item.description}</span>
                        </span>
                        <ArrowUpRight aria-label="Tanya lewat WhatsApp" className="mt-1 size-5 shrink-0 text-teal opacity-40 transition duration-300 ease-climb group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
                  <article key={p.id} style={{ "--i": i } as React.CSSProperties} className="stack-card grid overflow-hidden rounded-lg border border-line bg-raised lg:h-[540px] lg:grid-cols-[1fr_1.25fr]">
                    <div className="flex flex-col p-7 sm:p-10">
                      <p className="text-sm font-medium text-teal">{p.platform}{p.client_label && ` untuk ${p.client_label.charAt(0).toLowerCase()}${p.client_label.slice(1)}`}</p>
                      <h3 className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-3xl">{p.title}</h3>
                      <p className="mt-4 leading-relaxed text-muted">{p.need}</p>
                      <ul className="mt-6 space-y-2.5">
                        {p.points.map((point) => (
                          <li key={point} className="flex gap-3 leading-snug"><Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-teal" strokeWidth={2.5} />{point}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={`min-h-0 overflow-hidden ${i % 2 ? "bg-teal" : "bg-navy"}`}><Stage project={p} /></div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {s.steps.length > 0 && (
          <section id="cara-kerja" className="on-dark overflow-hidden bg-teal py-24 lg:py-32">
            <div className="wrap">
              <Reveal><h2 className="title max-w-2xl !text-ivory">Naik selangkah demi selangkah.</h2></Reveal>
              <div className="relative mt-14 lg:mt-24">
                {s.steps.length === 4 && <ScrollLine />}
                <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                  {s.steps.map((step, i) => (
                    <li key={step.title} className="lg:pr-10 lg:pt-[var(--rise)]" style={{ "--rise": s.steps.length === 4 ? `${208 - i * 69}px` : "0px" } as React.CSSProperties}>
                      <Reveal delay={i * 0.12}>
                        <span aria-hidden="true" className="block size-5 rounded-full border-4 border-ivory bg-teal" />
                        <h3 className="mt-5 text-2xl font-extrabold !text-ivory">{step.title}</h3>
                        <p className="mt-2 max-w-[17rem] leading-relaxed text-ivory">{step.text}</p>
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
            <Reveal className="relative rounded-lg bg-ivory p-6 sm:p-10"><ContactForm services={services.map((x) => x.title)} whatsapp={wa} /></Reveal>
          </div>
          <footer className="wrap mt-24 flex flex-col gap-8 border-t border-navy-line py-10 md:flex-row md:items-center md:justify-between">
            <div>
              <Image src="/brand/tanjakode-lockup-reverse.svg" alt="Tanjakode" width={150} height={32} unoptimized className="h-8 w-auto" />
              <p className="mt-3 font-mono text-sm font-medium text-bright">^ saatnya menanjak</p>
            </div>
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {socials.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-muted-dark hover:text-ivory">{label}</a></li>)}
            </ul>
            <p className="text-sm text-muted-dark">© {new Date().getFullYear()} Tanjakode</p>
          </footer>
        </section>
      </main>
    </Motion>
  );
}
