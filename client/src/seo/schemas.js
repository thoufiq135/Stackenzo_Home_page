import { SITE_CONFIG } from "./seoConfig";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    "@id": `${SITE_CONFIG.baseUrl}/#organization`,
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.name,
    url: SITE_CONFIG.baseUrl,
    logo: `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultImage}`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: [
      { "@type": "City", name: "Nellore" },
      { "@type": "City", name: "Tirupati" },
      { "@type": "City", name: "Chittoor" },
      { "@type": "City", name: "Hyderabad" },
      { "@type": "State", name: "Andhra Pradesh" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: SITE_CONFIG.socialProfiles,
    knowsAbout: [
      "Robotics Lab Setup for Schools",
      "STEM Education Programs",
      "AI and Robotics Education",
      "Coding and Electronics",
      "3D Printing Education",
      "Applied Research and Development",
      "Custom Software Engineering",
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.baseUrl}/#website`,
    url: SITE_CONFIG.baseUrl,
    name: SITE_CONFIG.name,
    publisher: { "@id": `${SITE_CONFIG.baseUrl}/#organization` },
  };
}

export function buildLocalBusinessSchema({
  city = SITE_CONFIG.address.locality,
  region = SITE_CONFIG.address.region,
  urlPath = "/Contact",
} = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.legalName} — ${city}`,
    url: `${SITE_CONFIG.baseUrl}${urlPath}`,
    image: `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultImage}`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: {
      "@type": "Place",
      name: `${city}, ${region}, India`,
    },
    sameAs: SITE_CONFIG.socialProfiles,
  };
}

export function buildServiceSchema({ name, description, urlPath, serviceType }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType || name,
    url: `${SITE_CONFIG.baseUrl}${urlPath}`,
    provider: { "@id": `${SITE_CONFIG.baseUrl}/#organization` },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function buildBreadcrumbSchema(items = []) {
  if (!items || items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.baseUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function buildArticleSchema({ title, description, slug, datePublished, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: `${SITE_CONFIG.baseUrl}${image || SITE_CONFIG.defaultImage}`,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.baseUrl,
    },
    publisher: { "@id": `${SITE_CONFIG.baseUrl}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.baseUrl}/blog/${slug}`,
    },
  };
}
