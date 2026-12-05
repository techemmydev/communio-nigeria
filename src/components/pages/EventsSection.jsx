import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { events } from "../../data/homeData";

export default function EventsSection() {
  return (
    <section id="events" className="bg-[#f0eee4] py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-amber-700">
              Stay connected
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#123d2a] sm:text-4xl">
              Upcoming events
            </h2>
          </div>
          <a
            href="/Login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900"
          >
            View all events <ArrowRight size={16} />
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.title}
              className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm"
            >
              <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-50 text-[#123d2a]">
                <span className="text-xs font-bold">{event.month}</span>
                <span className="font-display text-2xl font-bold">
                  {event.day}
                </span>
              </div>
              <div>
                <h3 className="font-semibold leading-5 text-[#123d2a]">
                  {event.title}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={13} />
                  {event.place}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <CalendarDays size={13} />
                  {event.type}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
