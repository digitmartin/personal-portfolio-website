import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Analytics } from "@/components/analytics";

const siteUrl = "https://ai.digitalmartinn.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a1120"
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: { default: "Digital Martin | AI Marketing Expert", template: "%s | Digital Martin" },
  description: "AI-powered digital marketing services for ambitious businesses.",
  openGraph: { type: "website", url: siteUrl, title: "Digital Martin", description: "Build smarter marketing systems with AI." },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<Footer /><Analytics /></body></html>;
}
