import { Users, BookOpen, CalendarDays } from "lucide-react";
import { features } from "../../data/homeData";

const iconMap = { users: Users, book: BookOpen, calendar: CalendarDays };
export default function FeatureCards() {
  return (
    <section
      // id="about"
      className="relative z-10 mx-auto -mt-8 grid max-w-7xl gap-4 px-5 sm:grid-cols-3 lg:px-8"
    >
      {features.map((feature) => {
        const Icon = iconMap[feature.icon];
        return (
          <article
            key={feature.title}
            className="rounded-2xl border border-emerald-950/5 bg-white p-6 text-center shadow-[0_12px_35px_rgba(20,50,30,.08)] transition hover:-translate-y-1"
          >
            <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-[#145438]">
              <Icon size={25} />
            </span>
            <h2 className="font-display text-xl font-semibold text-[#123d2a]">
              {feature.title}
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
              {feature.text}
            </p>
          </article>
        );
      })}
    </section>
  );
}
