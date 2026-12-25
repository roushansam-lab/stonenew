import { PageHero, CtaBand } from "../components/pages";
import { Industries, Work } from "../components/sections";
export const metadata = { title: "Industries", description: "Tile and stone shop drawings by industry." };
export default function Page() {
  return (
    <>
      <PageHero e="Industries" t="Industries served." s="Tile and stone drawings for six project sectors." crumbs={[["Industries"]]} />
      <Industries />
      <Work />
      <CtaBand />
    </>
  );
}
