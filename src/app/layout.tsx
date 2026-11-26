import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SkipLink } from "@/components/layout/skip-link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Suleiman | Software Developer",
    template: "%s | Suleiman",
  },
  description:
    "Personal portfolio and technology blog of Suleiman Osman Dahir, a Computer Science graduate focused on software engineering and emerging technologies.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "Suleiman | Software Developer",
    description:
      "Personal portfolio and technology blog of Suleiman Osman Dahir.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Suleiman | Software Developer",
    description:
      "Personal portfolio and technology blog of Suleiman Osman Dahir.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
