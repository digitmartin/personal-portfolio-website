import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, ChevronDown, Sparkles } from "lucide-react";
import { services } from "@/data/services";
import { HeroPortrait } from "@/components/hero-portrait";

export const metadata: Metadata = {
  title: { absolute: "AI-Powered Digital Marketing Specialist in Nepal | Martinn" },
  description: "Work with an AI-Powered Digital Marketing Specialist in Nepal. Digital Martinn helps small and medium businesses grow revenue in Nepal and worldwide.",
};

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Digital Martinn",
  url: "https://ai.digitalmartinn.com",
  description: "AI-powered digital marketing services for businesses in Nepal and worldwide.",
  areaServed: ["Nepal", "Worldwide"],
  founder: { "@type": "Person", name: "Martin Baraily" },
};

const faqs = [
  ["Who do you work with?", "I work with founders and marketing teams who want practical, measurable ways to grow."],
  ["How does an engagement begin?", "We start with a focused consultation to identify your audience, goals, and highest-value opportunity."],
  ["Do you work remotely?", "Yes. I work with clients in Nepal and internationally through focused remote collaboration."]
];

export default function Home() {
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
    <section className="relative overflow-hidden">
      <div className="grid-glow absolute inset-0 -z-10" />
      <div className="shell grid min-h-[600px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div>
          <p className="eyebrow"><Sparkles size={16} /> Digital growth, made practical</p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-[-.055em] sm:text-6xl lg:text-7xl">Build a clearer path to <span className="text-blue-400">sustainable growth.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">I help businesses turn advertising, funnels, content, and automation into a focused marketing system that converts.</p>
          <div className="mt-8 flex flex-wrap gap-4"><Link href="/contact" className="rounded-lg bg-blue-500 px-6 py-3.5 font-bold transition hover:-translate-y-0.5 hover:bg-blue-600">Book consultation <ArrowRight className="ml-1 inline" size={17} /></Link><Link href="/services" className="rounded-lg border border-slate-600 px-6 py-3.5 font-bold text-slate-200 transition hover:border-slate-400">Explore services</Link></div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-slate-400"><span className="flex items-center gap-2"><Check size={16} className="text-emerald-400" /> Clear priorities</span><span className="flex items-center gap-2"><Check size={16} className="text-emerald-400" /> Measurable outcomes</span><span className="flex items-center gap-2"><Check size={16} className="text-emerald-400" /> Practical execution</span></div>
        </div>
        <div className="relative"><div className="absolute -inset-8 rounded-full bg-blue-500/15 blur-3xl" /><HeroPortrait /></div>
      </div>
    </section>

    <section className="border-y border-slate-800 bg-slate-900/35"><div className="shell grid grid-cols-2 divide-x divide-slate-700/60 py-7 sm:grid-cols-4">{[["05", "Core services"], ["1:1", "Expert guidance"], ["Full-funnel", "Growth focus"], ["Remote", "Collaboration"]].map(([value, label]) => <div key={label} className="px-4 text-center"><p className="text-2xl font-extrabold text-blue-400">{value}</p><p className="mt-1 text-xs text-slate-400">{label}</p></div>)}</div></section>

    <section className="shell py-16 sm:py-20"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Services</p><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">The right pieces for a stronger marketing engine.</h2></div><Link href="/services" className="text-sm font-bold text-blue-400">View all services <ArrowRight className="inline" size={15} /></Link></div><div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map(service => { const Icon = service.icon; return <Link href={`/services/${service.slug}`} key={service.slug} className="card group p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/70"><Icon className="text-blue-400" /><h3 className="mt-5 text-lg font-bold">{service.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{service.description}</p><span className="mt-5 inline-block text-sm font-bold text-blue-400">Learn more <ArrowRight size={15} className="inline transition group-hover:translate-x-1" /></span></Link>; })}</div></section>

    <section className="border-y border-slate-800 bg-slate-900/40"><div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-[.9fr_1.1fr]"><div><p className="eyebrow">How we work</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Simple, focused, and built around your goals.</h2><p className="mt-5 max-w-xl leading-7 text-slate-400">No generic playbooks. Each engagement starts with the business result you need, then focuses only on the channels and systems that can help deliver it.</p></div><div className="grid gap-4 sm:grid-cols-3">{[["01", "Clarify", "Define the opportunity and success metric."], ["02", "Build", "Create a focused campaign, funnel, or system."], ["03", "Improve", "Measure results and refine what matters."]].map(([number, title, copy]) => <div className="card p-5" key={number}><span className="text-sm font-extrabold text-blue-400">{number}</span><p className="mt-4 font-bold">{title}</p><p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p></div>)}</div></div></section>

    <section className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_.9fr]"><div><p className="eyebrow">Questions, answered</p><h2 className="text-3xl font-extrabold">Let&apos;s make the next step easy.</h2><div className="mt-7 divide-y divide-slate-700">{faqs.map(([question, answer]) => <details key={question} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between font-bold">{question}<ChevronDown className="transition group-open:rotate-180" /></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{answer}</p></details>)}</div></div><div className="self-start rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/25 to-slate-800 p-8 sm:p-10"><p className="eyebrow">Your next step</p><h2 className="text-3xl font-extrabold tracking-tight">Ready to make marketing work harder?</h2><p className="mt-4 leading-7 text-slate-300">Let&apos;s identify the highest-leverage opportunity in your business.</p><Link href="/contact" className="mt-7 inline-block rounded-lg bg-blue-500 px-6 py-3.5 font-bold hover:bg-blue-600">Book consultation <ArrowRight className="ml-1 inline" size={17} /></Link></div></section>
  </main>;
}
