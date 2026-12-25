import { PageHero, CtaBand, About } from "../components/pages";
export const metadata = { title: "About us", description: "Who we are, our values and our global presence." };
export default function Page() {
  return (
    <>
      <PageHero e="About us" t="Focused on tile and stone." s="A specialized tile and stone shop drawing outsourcing studio." crumbs={[["About us"]]} />
      <About />
      <CtaBand />
    </>
  );
}
