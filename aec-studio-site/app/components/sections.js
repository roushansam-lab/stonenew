"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView, useScroll, useTransform, useMotionValue, animate } from "framer-motion";
import { ease, AC, SERVICES, INDUSTRIES, CAPS, STEPS, MODELS, FILTERS, HUE, WORK, CASES, CASE_SLUGS, TOOLS, FAQS, REGIONS } from "../data";
import { Drawing, Showcase } from "./premium";

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease, delay }}>{children}</motion.div>
);
export const Head = ({ e, t, s, dark }) => (
  <Reveal className="max-w-2xl">
    <p className={`font-sans text-xs uppercase tracking-[0.2em] ${dark ? "text-orange-400" : AC}`}>{e}</p>
    <h2 className={`mt-3 text-4xl font-semibold sm:text-5xl ${dark ? "text-white" : "text-slate-950"}`}>{t}</h2>
    {s && <p className={`mt-4 text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>{s}</p>}
  </Reveal>
);
export const Btn = ({ href, children, ghost, dark }) => (
  <Link href={href} className={`btn ${ghost ? `btn-line ${dark ? "text-white" : "text-slate-900"}` : "btn-gold"}`}>{children}</Link>
);
export const Marquee = ({ items }) => (
  <div className="overflow-hidden"><motion.div className="flex w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, ease: "linear", repeat: Infinity }}>
    {[...items, ...items].map((t, i) => <span key={i} className="whitespace-nowrap px-6 font-serif text-2xl italic text-slate-300">{t}<span className="ml-12 not-italic text-orange-400">◆</span></span>)}
  </motion.div></div>
);
export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 110]);
  return (
    <section id="top" ref={ref} className="marble relative overflow-hidden">
      <div className="relative mx-auto grid min-h-[86svh] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-orange-400"><span className="h-px w-12 bg-orange-400" />Tile & stone drawing studio</p>
          <h1 className="mt-7 text-5xl font-semibold leading-[1.02] text-white sm:text-7xl">
            {["Specialized", "Tile & Stone", "Shop Drawing Solutions"].map((l, i) => <span key={l} className="block overflow-hidden pb-1"><motion.span className={`block ${i === 1 ? "text-gold italic" : ""}`} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.15 + i * 0.15 }}>{l}</motion.span></span>)}
          </h1>
          <p className="mt-7 max-w-lg text-lg font-light text-slate-300">Professional, accurate and construction-ready tile and stone shop drawings for residential, commercial, hospitality and large-scale construction projects.</p>
          <div className="mt-10 flex flex-wrap gap-4"><Btn href="/contact">Request a sample drawing</Btn><Btn href="/portfolio" ghost dark>View portfolio</Btn></div>
        </div>
        <motion.div style={{ y }}><Showcase /></motion.div>
      </div>
      <div className="border-t border-white/10 py-5"><Marquee dark items={["Floor layouts", "Wall elevations", "Stone cladding", "Large-format tile", "Staircase details", "Movement joints", "Finish schedules", "Quantity take-offs"]} /></div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries" className="mx-auto max-w-7xl px-5 py-24">
      <Head e="Industries" t="Industries we serve." s="Tile and stone drawings for the projects where layout accuracy matters." />
      <motion.div className="mt-12 grid gap-px overflow-hidden rounded-none border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3" initial="h" whileInView="s" viewport={{ once: true, amount: 0.15 }} variants={{ s: { transition: { staggerChildren: 0.07 } } }}>
        {INDUSTRIES.map(([t, d], i) => (
          <motion.div key={t} variants={{ h: { opacity: 0, y: 20 }, s: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }} whileHover={{ backgroundColor: "#FBF6EA" }} className="bg-white p-7">
            <span className="font-sans text-xs text-slate-500">/ 0{i + 1}</span><h3 className="mt-3 text-xl font-semibold text-slate-950">{t}</h3><p className="mt-2 text-slate-600">{d}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export function Services() {
  const [i, setI] = useState(0); const s = SERVICES[i];
  return (
    <section id="services" className="border-y border-slate-200 bg-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head e="What we make" t="Core tile and stone services." s="From layout plans to submission documentation." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[360px_1fr]">
          <div role="tablist" className="flex gap-2 overflow-x-auto lg:flex-col">
            {SERVICES.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={i === k} onClick={() => setI(k)} className="relative min-h-[52px] shrink-0 rounded-lg px-4 text-left font-semibold text-slate-800">
                {i === k && <motion.span layoutId="svc" className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-slate-200" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative flex items-center gap-3"><span className={`font-sans text-xs ${i === k ? AC : "text-slate-500"}`}>0{k + 1}</span>{x.name}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease }} className="border border-slate-200 bg-white p-8 sm:p-10">
              <div className="marble mb-8 flex justify-center p-4 text-slate-200"><Drawing v={i} className="h-56 w-full" /></div>
              <h3 className="text-2xl font-bold text-slate-950">{s.name}</h3><p className="mt-3 text-lg text-slate-600">{s.lead}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">{s.pts.map((p) => <li key={p} className="flex gap-2 text-slate-700"><span className="text-orange-600">✓</span>{p}</li>)}</ul>
              <div className="mt-6 flex flex-wrap gap-2">{s.tools.map((t) => <span key={t} className="rounded border border-slate-200 px-2.5 py-1 font-sans text-xs text-slate-700">{t}</span>)}</div>
              <div className="mt-8 flex flex-wrap gap-3"><Btn href={`/services/${s.slug}`}>View full service</Btn><Btn ghost href="/contact">Request a quote</Btn></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head dark e="Technical capabilities" t="Precision in every layout." s="Tile and stone detailing, material coordination and construction documentation." />
        <motion.div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3" initial="h" whileInView="s" viewport={{ once: true, amount: 0.1 }} variants={{ s: { transition: { staggerChildren: 0.09 } } }}>
          {CAPS.map(([t, d], i) => (
            <motion.div key={t} variants={{ h: { opacity: 0, y: 24 }, s: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }} whileHover={{ y: -6, borderColor: "rgba(212,175,106,.6)" }} className="rounded-none border border-white/10 bg-white/[0.03] p-7">
              <span className="font-sans text-xs text-orange-400">0{i + 1}</span><h3 className="mt-3 text-xl font-semibold text-white">{t}</h3><p className="mt-2 text-slate-300">{d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head e="How we work" t="A delivery process built to protect your deadlines." />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: i * 0.12 }} style={{ originX: 0 }} className="h-0.5 bg-orange-500" />
              <div className="mt-4 flex justify-between font-sans text-xs text-slate-500"><span>0{i + 1}</span></div>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{t}</h3><p className="mt-2 text-slate-600">{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-20"><Head e="Engagement models" t="Four ways to work with us." /></div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MODELS.map(([t, d, tag], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <motion.div whileHover={{ y: -8 }} className={`h-full rounded-none p-7 ${i === 0 ? "bg-slate-950 text-slate-300 ring-2 ring-orange-500" : "border border-slate-200 bg-slate-50"}`}>
                <span className={`rounded-full px-3 py-1 font-sans text-xs ${i === 0 ? "bg-orange-500 text-slate-950" : "bg-slate-200 text-slate-700"}`}>{tag}</span>
                <h3 className={`mt-5 text-2xl font-bold ${i === 0 ? "text-white" : "text-slate-950"}`}>{t}</h3><p className="mt-3">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  const [f, setF] = useState("All"); const list = WORK.filter((w) => f === "All" || w[0] === f);
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24">
      <Head e="Selected work" t="Tile and stone drawing portfolio." s="Browse by drawing category." />
      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button key={x} onClick={() => setF(x)} className={`relative min-h-[44px] rounded-full px-5 text-sm font-semibold ${f === x ? "text-white" : "text-slate-700 hover:text-slate-950"}`}>
            {f === x && <motion.span layoutId="pf" className="absolute inset-0 rounded-full bg-slate-950" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}<span className="relative">{x}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map(([c, t, m]) => (
            <motion.article layout key={t} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.4, ease }} whileHover="h" className="lux group overflow-hidden border border-slate-200 bg-white">
              <motion.div variants={{ h: { scale: 1.08 } }} transition={{ duration: 0.8, ease }} className="marble flex aspect-[4/3] items-center p-4 text-slate-200"><Drawing v={["Floor", "Wall", "Cladding", "Stair"].findIndex((k) => t.includes(k)) >>> 0} className="w-full" /></motion.div>
              <div className="relative bg-white p-5"><span className={`font-sans text-xs uppercase ${AC}`}>{c}</span><h3 className="mt-1 font-semibold text-slate-950">{t}</h3><p className="text-sm text-slate-600">{m}</p></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export function Proof() {
  return (
    <section id="case-studies" className="bg-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head e="Case studies" t="How a drawing package comes together." s="Illustrative sample projects." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CASES.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.1}>
              <Link href={`/case-studies/${CASE_SLUGS[i]}`} className="block h-full rounded-none border border-slate-200 bg-white p-8 transition-transform lux">
                <span className={`font-sans text-xs uppercase ${AC}`}>{c.k}</span><h3 className="mt-3 text-xl font-bold text-slate-950">{c.t}</h3>
                <dl className="mt-4 space-y-3 text-sm">{c.info.map(([k, v]) => <div key={k}><dt className="font-sans text-xs uppercase text-slate-500">{k}</dt><dd className="text-slate-800">{v}</dd></div>)}</dl>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <Head e="Software & tools" t="What we work in." />
      <div className="mt-10 grid gap-5 md:grid-cols-3">{TOOLS.map(([t, d]) => <div key={t} className="rounded-none border border-slate-200 bg-white p-6"><h3 className="font-semibold text-slate-950">{t}</h3><p className="mt-2 text-slate-600">{d}</p></div>)}</div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Head e="FAQ" t="The questions most teams ask first." s="Cannot find your answer? Send us your question through the contact form." />
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map(([q, a], i) => (
            <div key={q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex min-h-[60px] w-full items-center justify-between py-4 text-left font-semibold text-slate-950">{q}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className="ml-4 text-2xl text-orange-600">+</motion.span></button>
              <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} className="overflow-hidden"><p className="pb-5 leading-relaxed text-slate-600">{a}</p></motion.div>}</AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const fc = "mt-1 min-h-[44px] w-full rounded-none border border-slate-300 bg-white px-3 text-slate-950";
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(196,155,85,.18),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <div>
          <Head dark e="Start with a sample" t="Send your drawings and finish schedule." s="We review the scope and prepare a sample tile or stone drawing for your approval." />
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            {REGIONS.map(([r, p]) => <div key={r} className="border-l-2 border-orange-500 pl-4"><dt className="text-sm text-slate-400">{r}</dt><dd className="font-sans text-white">{p}</dd></div>)}
          </dl>
        </div>
        <Reveal delay={0.1}>
          <AnimatePresence mode="wait">
            {sent ? <motion.p key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-none bg-white p-10 text-lg font-semibold text-slate-950">Thank you. We will be in touch.</motion.p> : (
              <motion.form key="f" exit={{ opacity: 0 }} onSubmit={(e) => { e.preventDefault(); setSent(true); /* TODO: connect API / CRM */ }} className="space-y-4 rounded-none bg-white p-7 shadow-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-900">Full name *<input required className={fc} /></label>
                  <label className="block text-sm font-medium text-slate-900">Work email *<input required type="email" className={fc} /></label>
                  <label className="block text-sm font-medium text-slate-900">Company<input className={fc} /></label>
                  <label className="block text-sm font-medium text-slate-900">Phone<input type="tel" className={fc} /></label>
                </div>
                <label className="block text-sm font-medium text-slate-900">Service *<select required className={fc}>{SERVICES.map((s) => <option key={s.id}>{s.name}</option>)}</select></label>
                <label className="block text-sm font-medium text-slate-900">Project details<textarea rows={4} className={fc + " py-2"} /></label>
                <label className="flex min-h-[44px] items-center gap-3 text-sm text-slate-700"><input type="checkbox" className="h-5 w-5 accent-orange-600" />Please send an NDA before I share files</label>
                <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="min-h-[52px] w-full rounded-none btn-gold font-semibold text-slate-950">Request a sample</motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

