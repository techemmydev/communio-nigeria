import { motion } from "framer-motion";
import { BookOpen, Church, Users } from "lucide-react";
import Reveal from "./Reveal";

const values = [
  {
    icon: Church,
    title: "Faith",
    text: "Rooted in prayer and the sacraments, we support one another in answering God's call.",
  },
  {
    icon: BookOpen,
    title: "Formation",
    text: "We share resources, reflections and experiences that strengthen human, spiritual and intellectual formation.",
  },
  {
    icon: Users,
    title: "Fraternity",
    text: "Distance should never mean isolation. We connect seminarians across every diocese in Nigeria.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[.22em] text-amber-700">
            About Us
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#123d2a] sm:text-5xl">
            Formed together,
            <br />
            for the Church.
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-slate-600">
            Communio Nigeria is a community for Catholic seminarians across the
            country. Our mission is to build real fraternity between seminaries,
            so that no one walks the road of formation alone.
          </p>
          <p className="mt-4 max-w-lg leading-7 text-slate-600">
            Our vision is a generation of priests who know each other, pray for
            each other and serve the Church as one body.
          </p>
        </Reveal>

        <div className="grid gap-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex gap-4 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#123d2a] text-[#e7c66f]">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-semibold text-[#123d2a]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
