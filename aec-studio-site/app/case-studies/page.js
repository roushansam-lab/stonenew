import { PageHero, CtaBand } from "../components/pages";
import { Proof } from "../components/sections";
export const metadata = { title: "Case studies", description: "Sample tile and stone drawing projects." };
export default function Page() {
  return (
    <>
      <PageHero e="Case studies" t="Case studies." s="Scope, materials, challenges and delivery." crumbs={[["Case studies"]]} />
      <Proof />
      <CtaBand />
    </>
  );
}
