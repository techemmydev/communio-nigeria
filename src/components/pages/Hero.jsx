import { ArrowRight, Cross } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#123d2a] text-white"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,42,27,.96)_0%,rgba(9,42,27,.83)_45%,rgba(9,42,27,.20)_100%)]" />
      <img
        src="https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTpkOWEwNWY3OWIwZmNkMGFkOjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAzMzFjZjcwMzM2ODowMDA2NjFlMzA2ZGM1ZGRmEAIYASIKaW1hZ2UvanBlZw=="
        alt="Students gathered on a university campus"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="mx-auto grid min-h-[570px] max-w-7xl items-center px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-50">
            <Cross size={14} className="text-[#e7c66f]" /> A COMMUNITY OF FAITH
            & FORMATION
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            United in Christ.
            <br />
            <span className="text-[#e7c66f]">Connected in Formation.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
            A digital community connecting Catholic seminarians across Nigeria
            through fraternity, formation, learning and shared mission.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="/Register"
              className="inline-flex items-center gap-2 rounded-full bg-[#e7c66f] px-6 py-3.5 text-sm font-bold text-[#123d2a] transition hover:bg-amber-300"
            >
              Join the Network <ArrowRight size={17} />
            </a>
            <a
              href="#community"
              className="rounded-full border border-white/50 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Learn More
            </a>
          </div>
          <div className="mt-12 flex items-center gap-4 text-sm text-white/75">
            <span className="h-px w-12 bg-[#e7c66f]" /> Fraternity · Formation ·
            Mission
          </div>
        </div>
      </div>
    </section>
  );
}
