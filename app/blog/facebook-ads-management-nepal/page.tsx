import type { Metadata } from "next";
import Link from "next/link";
import { readFileSync } from "node:fs";
import path from "node:path";

const slug = "/blog/facebook-ads-management-nepal";
const title = "Facebook Ads Management in Nepal: A Practical Guide";
const description = "Explore Facebook Ads management in Nepal: campaign goals, budgets, lead tracking, common mistakes, and when professional support may help your business.";
const published = "2026-12-18";
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  datePublished: published,
  dateModified: published,
  mainEntityOfPage: `https://ai.digitalmartinn.com${slug}`,
  author: { "@type": "Person", name: "Martin Baraily" },
  publisher: { "@type": "Organization", name: "Digital Martinn", url: "https://ai.digitalmartinn.com" },
};

export const metadata: Metadata = { title, description, alternates: { canonical: slug }, openGraph: { type: "article", title, description, url: slug, publishedTime: published, authors: ["Dr. Martin Baraily"] } };

function inline(value: string) { return value.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\[[^\]]+\]\(\/[^)]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s*]+)/g).filter(Boolean).map((part, index) => {
  const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)$/);
  if (link) return <a key={index} href={link[2]} className="text-blue-400 underline underline-offset-4 hover:text-blue-300">{link[1]}</a>;
  if (part.startsWith("**") && part.endsWith("**")) return <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
  if (part.startsWith("https://") || part.startsWith("http://")) return <a key={index} href={part} className="text-blue-400 underline underline-offset-4 hover:text-blue-300">{part}</a>;
  return part;
}); }

function articleBlocks(markdown: string) {
  const lines = markdown.replace(/\r/g, "").trim().split("\n");
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  const flushList = () => { if (list.length) { blocks.push(<ul key={blocks.length} className="my-6 list-disc space-y-2 pl-6 text-slate-300 marker:text-blue-400">{list.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>); list = []; } };
  for (const line of lines) {
    if (!line.trim()) { flushList(); continue; }
    if (line.startsWith("# ")) continue;
    if (line.startsWith("- ")) { list.push(line.slice(2)); continue; }
    flushList();
    if (line.startsWith("## ")) blocks.push(<h2 key={blocks.length} className="mb-5 mt-14 text-2xl font-bold tracking-tight text-white sm:text-3xl">{line.slice(3)}</h2>);
    else if (line.startsWith("### ")) blocks.push(<h3 key={blocks.length} className="mb-4 mt-9 text-xl font-bold text-white sm:text-2xl">{line.slice(4)}</h3>);
    else blocks.push(<p key={blocks.length} className="my-5 text-base leading-8 text-slate-300 sm:text-lg">{inline(line)}</p>);
  }
  flushList();
  return blocks;
}

export default function ArticlePage() {
  const markdown = readFileSync(path.join(process.cwd(), "data", "facebook-ads-management-nepal.md"), "utf8");
  return <main className="shell py-16 sm:py-24"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /><article className="mx-auto max-w-3xl"><Link href="/blog" className="text-sm font-semibold text-blue-400 hover:text-blue-300">← All insights</Link><header className="mt-8"><p className="eyebrow">Facebook & Instagram Ads</p><h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1><div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400"><span>Dr. Martin Baraily</span><span aria-hidden="true">·</span><time dateTime={published}>December 18, 2026</time></div></header><div className="my-10 flex min-h-48 items-end rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/50 via-blue-900/50 to-slate-900 p-7 sm:min-h-64 sm:p-10" aria-hidden="true"><span className="text-5xl font-black tracking-tight text-white/85 sm:text-7xl">Meta Ads</span></div><div>{articleBlocks(markdown)}</div></article></main>;
}

