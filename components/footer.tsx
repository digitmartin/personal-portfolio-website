import Link from "next/link";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return <footer className="border-t border-slate-800 bg-slate-950/50">
    <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div><p className="text-xl font-extrabold">Digital <span className="text-blue-400">Martin</span></p><p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">Practical AI marketing systems for businesses ready to grow with clarity.</p></div>
      <div><p className="font-bold">Quick links</p><div className="mt-4 grid gap-2 text-sm text-slate-400"><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/blog">Insights</Link><Link href="/contact">Contact</Link></div></div>
      <div><p className="font-bold">Expertise</p><div className="mt-4 grid gap-2 text-sm text-slate-400"><span>Meta ads</span><span>Landing pages &amp; funnels</span><span>Social media</span><span>Email automation</span><span>AI-powered strategy</span></div></div>
      <div><p className="font-bold">Let&apos;s talk</p><div className="mt-4 grid gap-3 text-sm text-slate-400"><a href="mailto:martinbaraily7@gmail.com" className="flex gap-2"><Mail size={17} /> Email Martin</a><a href="tel:9817349252" className="flex gap-2"><Phone size={17} /> 9817349252</a><p className="flex gap-2"><MapPin size={17} /> Dharan-16, Sunsari, Nepal</p><a aria-label="LinkedIn" href="#" className="flex gap-2"><Linkedin size={17} /> LinkedIn</a></div></div>
    </div>
    <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} Digital Martin. Built for meaningful growth.</div>
  </footer>;
}
