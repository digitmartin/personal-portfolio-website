import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = { metadataBase: new URL("https://digitalmartin.com"), title: { default: "Digital Martin | AI Marketing Expert", template: "%s | Digital Martin" }, description: "AI marketing strategy and automation consulting for ambitious businesses.", openGraph: { type: "website", title: "Digital Martin", description: "Build smarter marketing systems with AI." }, twitter: { card: "summary_large_image" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Navbar />{children}<Footer /></body></html>; }
