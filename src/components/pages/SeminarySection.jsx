import { ArrowUpRight, MapPin } from "lucide-react";
import { seminaries } from "../../data/homeData";
// import NigeriaMap from "../home/NigeriaMap";
export default function SeminarySection() {
  return (
    <section id="community" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.22em] text-amber-700">
            Our Seminarian Network
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#123d2a] sm:text-5xl">
            A community
            <br />
            without distance.
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-slate-600">
            From Lagos to Enugu, Abuja to Kaduna — we are one in Christ. Meet
            fellow seminarians and discover communities across Nigeria.
          </p>
          <a
            href="/Login"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-900 hover:text-emerald-700"
          >
            Explore the community <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {seminaries.map((place) => (
            <article
              key={place.name}
              className="group overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-sm"
            >
              <img
                src={place.image}
                alt={`${place.name} community location`}
                className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-36"
              />
              <div className="p-3">
                <h3 className="font-semibold text-[#123d2a]">{place.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={12} />
                  {place.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* NEW: Nigeria map on a light green background */}
      <div className="mt-14">{/* <NigeriaMap /> */}</div>
    </section>
  );
}
