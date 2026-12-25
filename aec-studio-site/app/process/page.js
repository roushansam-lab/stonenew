import { PageHero, CtaBand } from "../components/pages";
import { Process, Workflow } from "../components/sections";
export const metadata = { title: "Process", description: "Our delivery process, quality control and engagement models." };
export default function Page() {
  return (
    <>
      <PageHero e="How we work" t="Our working process." s="Clear scope, a pilot drawing, quality control and managed revisions." crumbs={[["Process"]]} />
      <Process />
      <Workflow />
      <CtaBand />
    </>
  );
}
