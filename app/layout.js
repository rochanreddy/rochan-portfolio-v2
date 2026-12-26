import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { content } from "./content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--body" });

export const metadata = {
  title: `${content.name}, ${content.role.toLowerCase()}`,
  description: `Meet the team. It's one guy: ${content.name}, ${content.role.toLowerCase()}.`,
};

export const viewport = { themeColor: "#a9c0c0", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
