import "./globals.css";
import { Jost, Cormorant_Garamond } from "next/font/google";
import Shell from "./components/Shell";
import { SITE } from "./data";

const sans = Jost({ subsets: ["latin"], variable: "--font-sans" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-serif" });

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Tile & Stone Shop Drawings | Brand Name", template: "%s | Brand Name" },
  description: "Specialized tile and stone shop drawing outsourcing studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
