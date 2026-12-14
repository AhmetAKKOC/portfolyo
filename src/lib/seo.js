/**
 * Single source of truth for the canonical origin.
 *
 * Deliberately a constant, NOT derived from the request `Host` header. Deriving it
 * (the previous approach in app/layout.jsx) had two costs: it opted the route out of
 * static rendering — every response came back `no-store` with `x-vercel-cache: MISS` —
 * and it made every hostname advertise itself as canonical, so apex and www each
 * claimed to be the original.
 */
export const SITE_URL = "https://ahmetakkoc.com";

export const LOCALES = {
  tr: { htmlLang: "tr", ogLocale: "tr_TR", path: "/" },
  en: { htmlLang: "en", ogLocale: "en_US", path: "/en" },
};

export const DEFAULT_LOCALE = "tr";

/**
 * Flip to `true` only once /en actually exists and returns 200.
 *
 * hreflang annotations pointing at a URL that 404s are worse than no annotations at
 * all — search engines drop the entire cluster, including the self-reference. Adding
 * the /en route and flipping this constant belong in the same change.
 */
export const EN_ROUTE_LIVE = true;

const META = {
  tr: {
    title: "Ahmet Akkoç | Bilgisayar Mühendisi & Frontend Developer",
    description:
      "Bilgisayar mühendisi Ahmet Akkoç’un portfolyosu. AIConnect V2, Telrics ve eDevlet Onay Medium’daki çalışmalarım ve mobil uygulamalarım Ayarında ile Kelimo.",
    ogDescription:
      "Çağrı merkezi, telekom ve dijital başvuru projelerinde geliştirdiğim arayüzler ve kendi mobil uygulamalarım.",
    imageAlt: "Ahmet Akkoç - Bilgisayar Mühendisi & Frontend Developer",
  },
  en: {
    title: "Ahmet Akkoç | Computer Engineer & Frontend Developer",
    description:
      "Computer engineer Ahmet Akkoç’s portfolio. My work on AIConnect V2, Telrics and eDevlet Onay Medium, and my mobile apps Ayarında and Kelimo.",
    ogDescription:
      "My work on contact center, telecom and digital application interfaces, alongside my personal mobile apps.",
    imageAlt: "Ahmet Akkoç - Computer Engineer & Frontend Developer",
  },
};

/**
 * Builds the Next.js Metadata object for a locale.
 *
 * `alternates` declares the canonical URL plus the reciprocal hreflang pair. Both
 * locales must list both languages and agree with each other, or search engines
 * discard the whole cluster.
 */
export function buildMetadata(locale = DEFAULT_LOCALE) {
  const meta = META[locale] ?? META[DEFAULT_LOCALE];
  const preview = locale === "en" ? "/orbit-en.jpg" : "/orbit-tr.jpg";
  const { ogLocale, path } = LOCALES[locale] ?? LOCALES[DEFAULT_LOCALE];

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      ...(EN_ROUTE_LIVE
        ? {
            languages: {
              tr: LOCALES.tr.path,
              en: LOCALES.en.path,
              "x-default": LOCALES.tr.path,
            },
          }
        : {}),
    },
    openGraph: {
      title: meta.title,
      description: meta.ogDescription,
      url: path,
      siteName: "Ahmet Akkoç",
      type: "website",
      locale: ogLocale,
      ...(EN_ROUTE_LIVE
        ? { alternateLocale: locale === "tr" ? [LOCALES.en.ogLocale] : [LOCALES.tr.ogLocale] }
        : {}),
      images: [
        {
          url: preview,
          width: 1200,
          height: 630,
          alt: meta.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.ogDescription,
      images: [preview],
    },
    icons: {
      icon: [{ url: "/favicon.png", type: "image/png" }],
      shortcut: "/favicon.png",
      apple: "/favicon.png",
    },
  };
}
