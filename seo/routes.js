/* Per-route <head> metadata and JSON-LD for crawlers.
   Every title, description and structured-data value must describe content
   that is visible on that page. Update `lastmod` when a page's content changes.
   `prerender: true` ships the page body as HTML; only use it for pages whose
   first render does not depend on the browser (viewport, storage, time). */

export const SITE_URL = "https://www.opalalign.com";
export const OG_IMAGE = `${SITE_URL}/opal-gos.png`;
export const ROBOTS = "index, follow, max-snippet:-1, max-image-preview:large";

export const ROUTES = [
  {
    path: "/",
    name: "Home",
    title: "OPAL Align | Dental Practice Revenue Recovery Software",
    description:
      "OPAL is revenue-recovery software for dental practices. It connects to your practice management system and recovers revenue automatically, with no new hires.",
    lastmod: "2026-11-20",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/contact-us",
    name: "Contact Us",
    type: "ContactPage",
    title: "Contact OPAL Align | Find Your Revenue Leaks",
    description:
      "Contact OPAL Align to find the revenue leaks in your practice. Share your name, company, website and email, and the OPAL team will get in touch.",
    lastmod: "2026-10-21",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/security",
    prerender: true,
    name: "Security",
    title: "Security | OPAL Align",
    description:
      "OPAL Align's security commitments: a program aligned with the SOC 2 Trust Services Criteria, Microsoft Azure hosting in the United States, and incident response.",
    lastmod: "2026-12-08",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/careers",
    prerender: true,
    name: "Careers",
    title: "Careers | OPAL Align",
    description:
      "Careers at OPAL Align. There are no open positions at the moment; new roles are shared on LinkedIn, so follow OPAL to hear about future opportunities.",
    lastmod: "2026-12-08",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/terms-of-service",
    prerender: true,
    name: "Terms of Service",
    title: "Terms of Service | OPAL Align",
    description:
      "The terms that govern use of the OPAL Align website, including acceptable use, SMS communications, intellectual property, disclaimers and limitation of liability.",
    lastmod: "2026-12-15",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    path: "/privacy-policy",
    prerender: true,
    name: "Privacy Policy",
    title: "Privacy Policy | OPAL Align",
    description:
      "How OPAL Align collects, uses and shares the personal information of people who use its websites and related services.",
    lastmod: "2025-11-26",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    path: "/sms-opt-in",
    name: "SMS Opt In",
    title: "SMS Opt In | OPAL Align",
    description:
      "Opt in to receive SMS messages and appointment reminders from Opal Align.",
    lastmod: "2025-11-29",
    changefreq: "yearly",
    priority: "0.3",
  },
];

export const urlFor = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "OPAL Align",
  legalName: "OPAL Align, Inc.",
  alternateName: ["OPAL", "OPAL gOS"],
  url: `${SITE_URL}/`,
  logo: OG_IMAGE,
  email: "admin@opalalign.com",
  telephone: "+1-877-996-6725",
  sameAs: [
    "https://www.linkedin.com/company/opal-gos/",
    "https://www.instagram.com/opal_gos/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-877-996-6725",
    email: "admin@opalalign.com",
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: "English",
  },
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "OPAL Align",
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en-US",
};

const software = {
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: "OPAL by OPAL Align",
  url: `${SITE_URL}/`,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Dental practice revenue recovery",
  operatingSystem: "Web",
  description:
    "OPAL is revenue-recovery software for dental practices and DSOs. It connects to the practice management system a practice already uses and automatically rebooks no-shows, recalls overdue patients, follows up on unscheduled treatment, collects open balances, and handles patient communication, with no new hires.",
  featureList: [
    "Rebook no-shows and patients with no future appointments",
    "Recall and reappoint patients not seen in months to years",
    "Attribute ad spend to patient visits",
    "Reach patients with overdue treatment",
    "Procedure-based patient communications and reminders",
    "Aged balances grouped, ranked, and worked until paid",
    "Reminders for open balances before the next visit",
    "Real-time patient messaging and team task assignment",
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Dental practices and dental service organizations (DSOs)",
  },
  publisher: { "@id": ORGANIZATION_ID },
};

export function jsonLdFor(route) {
  const url = urlFor(route.path);
  const isHome = route.path === "/";
  const webPage = {
    "@type": route.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: route.title,
    description: route.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": isHome ? SOFTWARE_ID : ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    dateModified: route.lastmod,
    inLanguage: "en-US",
  };

  if (isHome) {
    return { "@context": "https://schema.org", "@graph": [organization, website, software, webPage] };
  }

  const breadcrumbId = `${url}#breadcrumb`;
  webPage.breadcrumb = { "@id": breadcrumbId };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: route.name, item: url },
    ],
  };
  return { "@context": "https://schema.org", "@graph": [organization, website, webPage, breadcrumb] };
}

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const HEAD_START = "<!-- seo:start -->";
export const HEAD_END = "<!-- seo:end -->";

export function renderHead(route) {
  const url = urlFor(route.path);
  const title = escapeAttr(route.title);
  const description = escapeAttr(route.description);
  const jsonLd = JSON.stringify(jsonLdFor(route), null, 2).replace(/</g, "\\u003c");

  return `${HEAD_START}
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="${ROBOTS}" />
    <link rel="canonical" href="${url}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="OPAL Align" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="4167" />
    <meta property="og:image:height" content="4167" />
    <meta property="og:image:alt" content="OPAL logo" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${url}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <meta name="twitter:image:alt" content="OPAL logo" />

    <script type="application/ld+json">
${jsonLd}
    </script>
    ${HEAD_END}`;
}
