import pages from "./pages.json";
import { SITE, type SeoPath } from "./metadata";

const ORG = `${SITE}/#organization`;
const WEBSITE = `${SITE}/#website`;
const PRODUCT = `${SITE}/platform/monitoringhub#software`;
const abs = (path: string) => (path === "/" ? `${SITE}/` : SITE + path);
type Node = Record<string, unknown>;

const organization: Node = {
  "@type": "Organization",
  "@id": ORG,
  name: "Intellve",
  legalName: "Intellve Solutions Pvt. Ltd.",
  alternateName: "Intellve Solutions",
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", "@id": `${SITE}/#logo`, url: `${SITE}/brand/intellve-logo-search.png`, width: 500, height: 500 },
  description:
    "Intellve is a Mumbai-based software company that builds MonitoringHub, a Unified Operational Intelligence platform for monitoring security and operations across many sites.",
  email: "info@intellve.com",
  telephone: "+91 91360 55712",
  address: {
    "@type": "PostalAddress",
    streetAddress: "408, Manratna Business Park Junction, Off Tilak Road, Derasar Lane, Ghatkopar East",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400077",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+91 91360 55712",
    email: "info@intellve.com",
    url: `${SITE}/contact`,
  },
  sameAs: [
    "https://www.linkedin.com/company/intellve/",
    "https://www.youtube.com/@intellve",
    "https://www.facebook.com/intellve",
    "https://www.instagram.com/intellvesolutions/",
  ],
  hasCertification: ["ISO 9001:2015", "ISO 27001", "STQC"].map((name) => ({ "@type": "Certification", name })),
  knowsAbout: [
    "Central monitoring software",
    "CCTV monitoring",
    "Alarm monitoring",
    "Integrated Command and Control Centre (ICCC)",
    "Bank and ATM e-surveillance",
    "Unified operational intelligence",
  ],
};

const website: Node = {
  "@type": "WebSite",
  "@id": WEBSITE,
  url: `${SITE}/`,
  name: "Intellve",
  alternateName: "Intellve Solutions",
  inLanguage: "en-IN",
  publisher: { "@id": ORG },
};

const leaders: [string, string, string][] = [
  ["Atul J. Agarwal", "Chairman", "https://www.linkedin.com/in/atul-j-agarwal-19601923b/"],
  ["Aayush Agarwal", "Director & CEO", "https://www.linkedin.com/in/aayush-agarwal-4241589/"],
  ["Kamesh Ramamoorthy", "Director & Mentor", "https://www.linkedin.com/in/kamesh-ramamoorthy-0b24371/"],
  ["Sanjeev Aggarwal", "Sr. VP & Business Head", "https://www.linkedin.com/in/sanjeev-aggarwal-6183ba7"],
  ["Manoj Singh", "VP Operations", "https://www.linkedin.com/in/manoj-singh-2254aaa/"],
  ["Shakti Leekha", "Sarathy", "https://www.linkedin.com/in/shaktileekha/"],
];

const PAGE_TYPE: Record<string, string> = { about: "AboutPage", contact: "ContactPage", overview: "CollectionPage" };

export function pageSchema(path: SeoPath) {
  const page = pages[path];
  const url = abs(path);
  const graph: Node[] = [organization, website];
  const webpage: Node = {
    "@type": PAGE_TYPE[page.kind] ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE },
    publisher: { "@id": ORG },
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}/og?path=${encodeURIComponent(path)}` },
  };
  graph.push(webpage);

  if (page.breadcrumbs.length) {
    webpage.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: page.breadcrumbs.map(([name, to], i) => ({
        "@type": "ListItem", position: i + 1, name, item: abs(to),
      })),
    });
  }

  if (page.kind === "home" || page.kind === "about") webpage.about = { "@id": ORG };

  if (path === "/platform/monitoringhub" || page.kind === "hub") {
    const id = `${url}#software`;
    webpage.mainEntity = { "@id": id };
    const hubs = (Object.keys(pages) as SeoPath[]).filter((p) => pages[p].kind === "hub");
    graph.push({
      "@type": "SoftwareApplication",
      "@id": id,
      name: page.kind === "hub" ? page.label : "Intellve MonitoringHub",
      ...(page.kind === "hub" ? {} : { alternateName: "MonitoringHub" }),
      url,
      description: page.description,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: page.eyebrow,
      operatingSystem: "Web browser (Chrome, Edge, Firefox)",
      provider: { "@id": ORG },
      ...(page.kind === "hub"
        ? { isPartOf: { "@type": "SoftwareApplication", "@id": PRODUCT, name: "Intellve MonitoringHub", url: `${SITE}/platform/monitoringhub` } }
        : { hasPart: hubs.map((p) => ({ "@type": "SoftwareApplication", "@id": `${abs(p)}#software`, name: pages[p].label, url: abs(p) })) }),
    });
  }

  if (["industry", "iccc", "integrations"].includes(page.kind)) {
    const id = `${url}#service`;
    webpage.mainEntity = { "@id": id };
    graph.push({
      "@type": "Service",
      "@id": id,
      name: page.eyebrow,
      serviceType: page.eyebrow,
      description: page.description,
      url,
      provider: { "@id": ORG },
      areaServed: { "@type": "Country", name: "India" },
      ...(page.kind === "industry" ? { audience: { "@type": "BusinessAudience", audienceType: page.label } } : {}),
    });
  }

  if (page.kind === "overview") {
    const children = (Object.keys(pages) as SeoPath[]).filter((p) => p.startsWith(`${path}/`));
    webpage.mainEntity = {
      "@type": "ItemList",
      itemListElement: children.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: pages[p].label, url: abs(p) })),
    };
  }

  if (page.kind === "about") {
    graph.push(
      ...leaders.map(([name, jobTitle, link]) => ({
        "@type": "Person", name, jobTitle, affiliation: { "@id": ORG }, sameAs: [link],
      })),
    );
  }

  if (page.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
