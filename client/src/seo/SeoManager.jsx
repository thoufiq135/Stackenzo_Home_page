import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "./analytics";
import { getRouteSeo, SITE_CONFIG } from "./seoConfig";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildServiceSchema,
  buildWebSiteSchema,
} from "./schemas";

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function applySeoToDocument({
  title,
  description,
  keywords,
  canonicalUrl,
  robots = "index, follow",
  ogType = "website",
  ogImage,
  schemas = [],
}) {
  if (title) document.title = title;

  upsertMeta("name", "description", description);
  if (keywords) upsertMeta("name", "keywords", keywords);
  upsertMeta("name", "robots", robots);

  const gscToken = import.meta.env.VITE_GSC_VERIFICATION;
  if (gscToken) {
    upsertMeta("name", "google-site-verification", gscToken);
  }

  upsertLink("canonical", canonicalUrl);

  const resolvedImage = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${SITE_CONFIG.baseUrl}${ogImage}`
    : `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultImage}`;

  // Open Graph
  upsertMeta("property", "og:site_name", SITE_CONFIG.name);
  upsertMeta("property", "og:type", ogType);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:image", resolvedImage);
  upsertMeta("property", "og:locale", "en_IN");

  // Twitter / X
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", resolvedImage);

  // JSON-LD Structured Data
  document.head
    .querySelectorAll('script[data-stackenzo-seo="true"]')
    .forEach((node) => node.remove());

  schemas.filter(Boolean).forEach((schemaObj) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-stackenzo-seo", "true");
    script.textContent = JSON.stringify(schemaObj);
    document.head.appendChild(script);
  });
}

/**
 * Global route-reactive SEO manager mounted in App.jsx.
 */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const canonicalUrl = `${SITE_CONFIG.baseUrl}${seo.canonicalPath || pathname}`;

    const schemas = [buildOrganizationSchema(), buildWebSiteSchema()];

    if (seo.breadcrumbs) {
      schemas.push(buildBreadcrumbSchema(seo.breadcrumbs));
    }
    if (seo.serviceType) {
      schemas.push(
        buildServiceSchema({
          name: seo.title,
          description: seo.description,
          urlPath: seo.canonicalPath || pathname,
          serviceType: seo.serviceType,
        })
      );
    }
    if (pathname.toLowerCase() === "/contact" || pathname.toLowerCase() === "/labcontact") {
      schemas.push(buildLocalBusinessSchema({ urlPath: seo.canonicalPath || pathname }));
    }

    applySeoToDocument({
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      canonicalUrl,
      robots: seo.robots || "index, follow",
      ogType: seo.ogType || "website",
      schemas,
    });

    trackPageView(pathname, seo.title);
  }, [pathname]);

  return null;
}

/**
 * Per-page SEO override component for dynamic routes (Blog articles, Local SEO pages, Program details, 404).
 */
export function SeoHead({
  title,
  description,
  keywords,
  canonicalPath,
  robots = "index, follow",
  ogType = "website",
  ogImage,
  extraSchemas = [],
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = `${SITE_CONFIG.baseUrl}${canonicalPath || pathname}`;
    const schemas = [
      buildOrganizationSchema(),
      buildWebSiteSchema(),
      ...extraSchemas.filter(Boolean),
    ];

    applySeoToDocument({
      title,
      description,
      keywords,
      canonicalUrl,
      robots,
      ogType,
      ogImage,
      schemas,
    });
  }, [title, description, keywords, canonicalPath, pathname, robots, ogType, ogImage, extraSchemas]);

  return null;
}
