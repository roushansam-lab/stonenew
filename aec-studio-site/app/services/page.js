import { PageHero, CtaBand, ServicesIndex } from "../components/pages";
import { Workflow, Tools } from "../components/sections";
export const metadata = { title: "Services", description: "Tile and stone shop drawings, technical details and material documentation." };
export default function Page() {
  return (
    <>
      <PageHero e="What we do" t="Tile and stone, nothing else." s="Layouts, elevations, details, schedules and revisions." crumbs={[["Services"]]} />
      <ServicesIndex />
      <Workflow />
      <Tools />
      <CtaBand />
    </>
  );
}
