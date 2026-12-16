export function ContactForm() {
  const field = "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-3 text-sm outline-none transition focus:border-blue-500";

  return <form action="https://formsubmit.co/martinbaraily7@gmail.com" method="POST" className="card p-6 sm:p-8">
    <input type="hidden" name="_subject" value="New enquiry from the Digital Martin website" />
    <input type="hidden" name="_template" value="table" />
    <input type="hidden" name="_captcha" value="false" />
    <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
    <h2 className="text-2xl font-bold">Tell me about your goals</h2>
    <p className="mt-2 text-sm text-slate-400">I&apos;ll get back to you within two business days.</p>
    <div className="mt-7 grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold">Name<input required name="name" autoComplete="name" className={field} /></label>
      <label className="text-sm font-semibold">Email<input required type="email" name="email" autoComplete="email" className={field} /></label>
      <label className="text-sm font-semibold">Phone<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label className="text-sm font-semibold">Business name<input name="business" autoComplete="organization" className={field} /></label>
    </div>
    <label className="mt-5 block text-sm font-semibold">Service interested in
      <select name="service" className={field}>
        <option>AI Marketing Strategy</option><option>Marketing Automation</option><option>Content Marketing</option><option>SEO with AI</option><option>Social Media Marketing</option><option>AI Business Consulting</option><option>Lead Generation</option><option>Email Marketing Automation</option><option>Prompt Engineering</option><option>Other</option>
      </select>
    </label>
    <label className="mt-5 block text-sm font-semibold">Message<textarea required name="message" minLength={10} rows={5} className={field} /></label>
    <button type="submit" className="mt-6 rounded-lg bg-blue-500 px-6 py-3.5 text-sm font-bold transition hover:bg-blue-600">Submit enquiry</button>
    <p className="mt-4 text-xs leading-5 text-slate-500">Your details are protected by spam screening and delivered to martinbaraily7@gmail.com.</p>
  </form>;
}
