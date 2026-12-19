import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "../landing/content/site";
import "./globals.css";

const barlow = localFont({
  src: "./fonts/barlow-condensed.woff2",
  variable: "--font-barlow",
  weight: "800",
});

const condensed = localFont({
  src: "./fonts/roboto-condensed.woff2",
  variable: "--font-condensed",
  weight: "100 900",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: site.pages?.[0]?.meta_title,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${barlow.variable} ${condensed.variable} ${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
