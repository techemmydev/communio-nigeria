import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Before Communio, I only knew the brothers in my own seminary. Now I have friends praying for me in every part of Nigeria.",
    name: "Br. Michael A.",
    role: "Philosophy, Year 2",
  },
  {
    quote:
      "The webinars gave me practical guidance I could not find in textbooks. It feels like formation continues beyond the classroom.",
    name: "Br. Joseph O.",
    role: "Theology, Year 1",
  },
  {
    quote:
      "Meeting seminarians from other dioceses at the retreat reminded me that the Church is much bigger than my own corner.",
    name: "Br. Francis E.",
    role: "Theology, Year 3",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-amber-700">
          Testimonials
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#123d2a] sm:text-5xl">
          Voices from the community.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.12}>
            <motion.figure
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex h-full flex-col rounded-2xl border border-emerald-950/10 bg-white p-7 shadow-sm"
            >
              <Quote size={28} className="text-[#e7c66f]" />
              <blockquote className="mt-4 flex-1 leading-7 text-slate-700">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#123d2a] text-sm font-bold text-[#e7c66f]">
                  {t.name.split(" ").pop()[0]}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#123d2a]">
                    {t.name}
                  </span>
                  <span className="block text-xs text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
