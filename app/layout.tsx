import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Framer — The internet is your canvas",
  description: "Framer is the best tool to build professional sites. It’s the only design tool that actually works like the web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} h-full antialiased inter-variants`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-canvas text-ink selection:bg-accent-blue/30 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
