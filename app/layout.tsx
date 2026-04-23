import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Calibre CV | Heritage Modernity in Career Strategy",
  description: "Bespoke resume strategy for high-earning professionals. ATS-optimized formatting, one-on-one executive consultation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-text-main bg-background">{children}</body>
    </html>
  );
}
