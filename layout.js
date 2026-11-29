import "./globals.css";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import { profile } from "./data";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Newsreader({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: `${profile.name} | Personal Website`,
  description: profile.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
