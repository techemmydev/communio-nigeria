import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Reveal from "./Reveal";

const events = [
  {
    month: "Jan",
    day: "18",
    title: "National Seminarians' Retreat",
    place: "Enugu",
    time: "9:00 AM",
    text: "A weekend of prayer, silence and fellowship for seminarians from every region.",
  },
  {
    month: "Feb",
    day: "08",
    title: "Formation Webinar Series",
    place: "Online",
    time: "6:00 PM",
    text: "Priests and formators share practical guidance on discernment and priestly life.",
  },
  {
    month: "Mar",
    day: "22",
    title: "Inter-Seminary Gathering",
    place: "Abuja",
    time: "10:00 AM",
    text: "Meet brothers from other seminaries through Mass, talks and shared meals.",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="bg-emerald-50/60 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-amber-700">
            Upcoming Events
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#123d2a] sm:text-5xl">
            Come, gather with us.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex h-full flex-col rounded-2xl border border-emerald-950/10 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-[#123d2a] text-center text-white">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#e7c66f]">
                        {e.month}
                      </p>
                      <p className="font-display text-2xl font-bold leading-none">
                        {e.day}
                      </p>
                    </div>
                  </div>
                  <h3 className="font-semibold leading-snug text-[#123d2a]">
                    {e.title}
                  </h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">
                  {e.text}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {e.place}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {e.time}
                  </span>
                </div>
                <a
                  href="#join"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-700"
                >
                  Register <ArrowUpRight size={16} />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
