import Image from "next/image";
import { Sparkles } from "lucide-react";

export function HeroPortrait() {
  return (
    <div className="relative isolate mx-auto aspect-[.92] w-full max-w-[470px] overflow-hidden rounded-[2rem] border border-blue-300/15 bg-slate-900 shadow-[0_24px_70px_rgba(2,6,23,.48)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_16%,rgba(96,165,250,.58),transparent_24%),radial-gradient(circle_at_83%_69%,rgba(16,185,129,.18),transparent_23%),linear-gradient(145deg,#1e2d5c_0%,#131d34_51%,#0a1120_100%)]" />
      <div className="absolute left-1/2 top-[12%] h-[62%] w-[72%] -translate-x-1/2 rounded-full border border-blue-200/15 bg-blue-300/5 shadow-[0_0_38px_rgba(96,165,250,.2)]" />
      <div className="absolute left-1/2 top-[8%] h-[70%] w-[82%] -translate-x-1/2 rounded-full border border-dashed border-blue-200/20" />
      <div className="absolute left-7 top-7 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-blue-100 backdrop-blur-md"><Sparkles size={12} className="text-blue-300" /> AI marketing consultant</div>
      <div className="absolute left-[13%] top-[35%] h-2 w-2 rounded-full bg-blue-200 shadow-[0_0_24px_7px_rgba(96,165,250,.7)]" />
      <div className="absolute right-[13%] top-[46%] h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_24px_7px_rgba(52,211,153,.55)]" />
      <div className="absolute right-[28%] top-[22%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_18px_5px_rgba(255,255,255,.5)]" />
      <Image src="/martin-portrait.png" alt="Martin Baraily, AI Marketing Expert" fill priority sizes="(max-width: 1023px) 90vw, 470px" className="relative z-10 scale-[1.2] -translate-y-5 object-contain object-bottom" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent" />
      <div className="absolute bottom-5 left-5 z-20 right-5 rounded-2xl border border-white/15 bg-slate-950/65 px-4 py-3 backdrop-blur-md">
        <p className="text-sm font-extrabold tracking-wide text-white">MARTIN BARAILY</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[.16em] text-blue-200">AI marketing expert · Dharan, Nepal</p>
      </div>
    </div>
  );
}
