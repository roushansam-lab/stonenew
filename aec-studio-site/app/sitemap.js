import { SITE, SERVICES, CASE_SLUGS } from "./data";
export default function sitemap() {
  const p = ["", "/services", "/industries", "/process", "/portfolio", "/case-studies", "/about", "/faq", "/contact"];
  return [...p.map((x) => SITE + x), ...SERVICES.map((s) => `${SITE}/services/${s.slug}`), ...CASE_SLUGS.map((x) => `${SITE}/case-studies/${x}`)].map((url) => ({ url, lastModified: new Date() }));
}
