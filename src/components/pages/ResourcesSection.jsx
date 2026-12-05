import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Download, Headphones, ScrollText } from "lucide-react";
import Reveal from "./Reveal";

const tabs = ["All", "Prayers", "Reading", "Audio"];

// Replace titles, text and links with your real resources
const resources = [
  {
    category: "Prayers",
    icon: ScrollText,
    title: "Morning Offering for Seminarians",
    text: "A short daily prayer to place your studies and formation in God's hands.",
    href: "#",
  },
  {
    category: "Prayers",
    icon: ScrollText,
    title: "Prayer Before Study",
    text: "Ask for wisdom and focus before you open the books.",
    href: "#",
  },
  {
    category: "Reading",
    icon: BookOpen,
    title: "Reading Guide for Philosophy Years",
    text: "A suggested reading path to help you get the most from your first years.",
    href: "#",
  },
  {
    category: "Reading",
    icon: BookOpen,
    title: "Understanding Priestly Formation",
    text: "An overview of the four pillars: human, spiritual, intellectual and pastoral.",
    href: "#",
  },
  {
    category: "Audio",
    icon: Headphones,
    title: "Talks from Formators",
    text: "Recorded reflections on discernment, obedience and community life.",
    href: "#",
  },
  {
    category: "Audio",
    icon: Headphones,
    title: "Guided Evening Examen",
    text: "A ten-minute guided reflection to end your day in gratitude.",
    href: "#",
  },
];

export default function ResourcesSection() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All"
      ? resources
      : resources.filter((r) => r.category === active);

  return (
    <section id="resources" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-amber-700">
          Formation Resources
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#123d2a] sm:text-5xl">
          Tools for the journey.
        </h2>
        <p className="mt-4 leading-7 text-slate-600">
          Prayers, readings and talks gathered to support your daily formation.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`relative rounded-full px-5 py-2 text-sm font-semibold transition ${
              active === tab
                ? "text-white"
                : "bg-emerald-950/5 text-emerald-900 hover:bg-emerald-950/10"
            }`}
          >
            {active === tab && (
              <motion.span
                layoutId="resource-tab"
                className="absolute inset-0 rounded-full bg-[#123d2a]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{tab}</span>
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map(({ icon: Icon, ...r }) => (
            <motion.article
              key={r.title}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-2xl border border-emerald-950/10 bg-white p-6 shadow-sm"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#123d2a] text-[#e7c66f]">
                <Icon size={20} />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-amber-700">
                {r.category}
              </p>
              <h3 className="mt-1 font-semibold text-[#123d2a]">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                {r.text}
              </p>
              <a
                href={r.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-700"
              >
                Open <Download size={15} />
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
