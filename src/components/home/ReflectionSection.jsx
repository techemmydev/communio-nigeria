import { Quote } from "lucide-react";
import Reveal from "./Reveal";

// Add as many as you like. The list rotates by day of the year.
const reflections = [
  {
    reference: "Philippians 4:6-7",
    text: "Bring every worry to God in prayer, and let His peace guard your heart and mind as you continue your formation.",
  },
  {
    reference: "John 15:5",
    text: "Fruitfulness comes from remaining in Christ. Stay close to Him in prayer today, and the work will follow.",
  },
  {
    reference: "Psalm 27:14",
    text: "Wait on the Lord with courage. The seasons of waiting in formation are never wasted.",
  },
  {
    reference: "Matthew 11:28",
    text: "When the studies and the schedule feel heavy, Christ invites you to come to Him and rest.",
  },
  {
    reference: "Isaiah 41:10",
    text: "You do not walk this vocation alone. God is with you, and so are your brothers.",
  },
];

function getTodaysReflection() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  return reflections[dayOfYear % reflections.length];
}

export default function ReflectionSection() {
  const today = getTodaysReflection();
  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="px-5 py-20 lg:px-8">
      <Reveal className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123d2a] to-[#0b2e20] p-8 text-center text-white sm:p-14">
          <Quote
            size={80}
            className="absolute -left-2 -top-2 text-white/5"
            aria-hidden="true"
          />
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e7c66f]">
            Daily Reflection
          </p>
          <p className="mt-1 text-xs text-white/50">{dateLabel}</p>
          <p className="mt-6 font-display text-2xl font-medium leading-snug sm:text-3xl">
            {today.text}
          </p>
          <p className="mt-6 text-sm font-semibold text-[#e7c66f]">
            {today.reference}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
