import { ArrowRight, Cross } from "lucide-react";
import NigeriaMap from "../home/NigeriaMap";
export default function JoinSection() {
  return (
    <section id="join" className="px-5 py-16 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#123d2a] p-8 text-white sm:p-12 md:flex-row md:items-center">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#e7c66f]">
            <Cross size={15} /> One community. One mission.
          </div>
          <h2 className="max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Join a growing community of seminarians across Nigeria.
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-white/75">
            Connect with brothers in formation, share knowledge and grow
            together in faith.
          </p>
        </div>
        <a
          href="mailto:hello@communionigeria.org"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e7c66f] px-6 py-3.5 text-sm font-bold text-[#123d2a] hover:bg-amber-300"
        >
          Get started <ArrowRight size={17} />
        </a>
        <NigeriaMap />
      </div>
    </section>
  );
}
