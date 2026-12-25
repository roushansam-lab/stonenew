import { PageHero, CtaBand } from "../components/pages";
import { Work, Proof } from "../components/sections";
export const metadata = { title: "Portfolio", description: "Selected projects in tile and stone shop drawings." };
export default function Page() {
  return (
    <>
      <PageHero e="Portfolio" t="Work that speaks for itself." s="Filter by drawing category." crumbs={[["Portfolio"]]} />
      <Work />
      <Proof />
      <CtaBand />
    </>
  );
}
