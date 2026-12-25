import { PageHero } from "../components/pages";
import { Contact } from "../components/sections";
export const metadata = { title: "Contact", description: "Request a sample drawing or a quote." };
export default function Page() {
  return (
    <>
      <PageHero e="Contact" t="Let us talk about your project." s="Tell us about your tile and stone scope." crumbs={[["Contact"]]} />
      <Contact />
    </>
  );
}
