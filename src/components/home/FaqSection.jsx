import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Who can join Communio Nigeria?",
    a: "Any Catholic seminarian in Nigeria, from any diocese or religious congregation, is welcome to join.",
  },
  {
    q: "Is there a cost to join?",
    a: "No. Membership is free. Some events may have a small fee to cover venue and meals, which is always announced in advance.",
  },
  {
    q: "Do I need approval from my seminary?",
    a: "We encourage you to inform your rector or formator. Please follow your seminary's guidelines on outside activities.",
  },
  {
    q: "How can I take part in events?",
    a: "Use the Register link on any event, or contact us through the Join section and we will send you the details.",
  },
  {
    q: "Can priests and formators get involved?",
    a: "Yes. We welcome priests and formators who would like to speak at webinars, lead retreats or mentor seminarians.",
  },
];

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-emerald-950/10">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-semibold text-[#123d2a]">{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 text-emerald-800"
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 leading-7 text-slate-600">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[.22em] text-amber-700">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#123d2a]">
            Questions, answered.
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Can't find what you're looking for? Reach out through the Join
            section and we'll gladly help.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-t border-emerald-950/10">
            {faqs.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
