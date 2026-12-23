import { SITE_URL } from "./env";
import { socialLinks } from "./links";
import type { Service, Settings } from "./types";

export const ORG_ID = `${SITE_URL}/#organisasi`;

/** Identitas merek untuk Google: nama situs, logo, dan semua akun resmi (sameAs). */
export const brandGraph = (s: Settings, services: Service[] = []) => [
  {
    "@type": "WebSite", "@id": `${SITE_URL}/#situs`, url: `${SITE_URL}/`, name: "Tanjakode",
    alternateName: ["Tanjakode Software House", "tanjakode.my.id"], inLanguage: "id", publisher: { "@id": ORG_ID },
  },
  {
    "@type": "ProfessionalService", "@id": ORG_ID, name: "Tanjakode", alternateName: ["Tanjakode Software House", "Tanja Kode"], slogan: "Saatnya menanjak",
    url: `${SITE_URL}/`, logo: `${SITE_URL}/icon-512.png`, image: `${SITE_URL}/og.png`, description: s.seo_description,
    telephone: `+${s.whatsapp}`, ...(s.email && { email: s.email }), areaServed: ["Batam", "Pekanbaru"], knowsLanguage: "id",
    sameAs: socialLinks(s).map(([, url]) => url),
    ...(services.length > 0 && { makesOffer: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.description } })) }),
  },
];

export const ldJson = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
