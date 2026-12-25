import { notFound } from "next/navigation";
import { CASES, CASE_SLUGS } from "../../data";
import { Article } from "../../components/pages";
export function generateStaticParams() { return CASE_SLUGS.map((slug) => ({ slug })); }
export function generateMetadata({ params }) { const i = CASE_SLUGS.indexOf(params.slug); return i < 0 ? {} : { title: CASES[i].t, description: CASES[i].info[1][1] }; }
export default function Page({ params }) {
  const i = CASE_SLUGS.indexOf(params.slug); if (i < 0) notFound();
  const c = CASES[i];
  return <Article cat={c.k} title={c.t} info={c.info} crumbs={[["Case studies", "/case-studies"], [c.t]]} />;
}
