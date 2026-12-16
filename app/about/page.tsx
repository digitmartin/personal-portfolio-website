import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About Martin Baraily" };

export default function About() {
  return <main className="shell">
    <div className="grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
      <div className="relative min-h-[390px] overflow-hidden rounded-2xl border border-slate-700/70 bg-gradient-to-br from-blue-500/25 via-slate-800 to-slate-950">
        <Image src="/martin-portrait.png" alt="Martin Baraily, AI Marketing Expert" fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-contain object-bottom p-5" />
      </div>
      <div>
        <p className="eyebrow">About Martin</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">A thoughtful partner for the AI-powered marketing era.</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">I&apos;m Martin Baraily, an AI Marketing Expert &amp; Consultant based in Dharan, Nepal. I help teams turn new technology into marketing that feels more relevant, more efficient and more human.</p>
        <p className="mt-5 leading-8 text-slate-400">My approach is grounded in strategy first. The goal is never to add AI for its own sake; it&apos;s to create useful systems that help businesses serve people better and grow with confidence.</p>
        <Link href="/contact" className="mt-7 inline-block rounded-lg bg-blue-500 px-6 py-3.5 font-bold">Book consultation</Link>
      </div>
    </div>
    <section className="mt-16 grid gap-5 md:grid-cols-3">
      {[["Mission", "Make intelligent marketing practical for growing businesses."], ["Vision", "A future where technology makes thoughtful brands more useful."], ["Values", "Clarity, curiosity, measurable progress and honest collaboration."]].map(([title, copy]) => <div className="card p-6" key={title}><h2 className="font-bold">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-400">{copy}</p></div>)}
    </section>
  </main>;
}
