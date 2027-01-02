import { Inter } from "next/font/google";
import { content } from "./content";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--sans" });

export const metadata = {
  title: `${content.name}, ${content.role.toLowerCase()}`,
  description: `Meet the team. It's one guy: ${content.name}, ${content.role.toLowerCase()}.`,
};

export const viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
