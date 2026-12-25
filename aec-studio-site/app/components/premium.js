"use client";
import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";

const grid = (xs, ys, x1, x2, y1, y2) => xs.map((x) => `M${x} ${y1}V${y2}`).join("") + ys.map((y) => `M${x1} ${y}H${x2}`).join("");
export const PLANS = [
  ["Floor tile layout", "M40 40H360V250H40Z", grid([104,168,232,296], [82,124,166,208], 40,360,40,250), "M168 124h64v42h-64Z"],
  ["Wall elevation", "M40 30H360V260H40Z", grid([120,200,280], [76,122,168,214], 40,360,30,260), "M150 122h100v46H150ZM200 92v-24m-14 0h28"],
  ["Stone cladding", "M40 40H360V250H40Z", "M40 92H360M40 150H360M40 198H360M130 40V92M262 40V92M90 92V150M210 92V150M310 92V150M160 150V198M280 150V198M110 198V250M236 198V250", "M46 70q60-18 84 8M214 132q40-30 96-6M118 236q50-34 112-12"],
  ["Stair & landing", "M40 250H104V210H168V170H232V130H296V90H360", "M40 262H116V222H180V182H244V142H308V102H360", "M104 210l8-4M168 170l8-4M232 130l8-4M296 90l8-4"],
];
export function Drawing({ v = 0, className = "" }) {
  const [name, a, b, c] = PLANS[v % PLANS.length];
  const draw = (delay) => ({ initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.6, delay, ease: "easeInOut" } });
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} role="img" aria-label={name}>
      <motion.path d={a} strokeWidth="2" {...draw(0)} /><motion.path d={b} opacity=".7" {...draw(0.4)} /><motion.path d={c} stroke="#D4AF6A" strokeWidth="1.6" {...draw(1)} />
      <path d="M40 280H360M40 273v14M360 273v14" stroke="#D4AF6A" />
    </svg>
  );
}
export function Showcase() {
  const [v, setV] = useState(0); const still = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 90, damping: 14 }); const ry = useSpring(useMotionValue(0), { stiffness: 90, damping: 14 });
  useEffect(() => { if (still) return; const id = setInterval(() => setV((x) => (x + 1) % PLANS.length), 4800); return () => clearInterval(id); }, [still, v]);
  const move = (e) => { if (still || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 14); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14); };
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }} className="gold-frame p-5 sm:p-8">
        <div className="flex justify-between text-xs uppercase tracking-[0.25em] text-[#D4AF6A]"><span>{PLANS[v][0]}</span><span>Sheet T-10{v + 1}</span></div>
        <AnimatePresence mode="wait"><motion.div key={v} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Drawing v={v} className="mt-4 w-full text-stone-200" /></motion.div></AnimatePresence>
        <div className="mt-3 flex justify-center">{PLANS.map((p, i) => <button key={p[0]} aria-label={p[0]} onClick={() => setV(i)} className="flex h-11 w-11 items-center justify-center"><span className={`h-0.5 transition-all duration-500 ${i === v ? "w-9 bg-[#D4AF6A]" : "w-4 bg-white/25"}`} /></button>)}</div>
      </motion.div>
    </div>
  );
}
