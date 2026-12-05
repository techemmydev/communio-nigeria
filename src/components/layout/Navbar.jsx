import { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Community", "#community"],
  ["Resources", "#resources"],
  ["Events", "#events"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-[#faf8f1]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5"
          aria-label="Communio Nigeria home"
        >
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#123d2a] text-[#e7c66f]">
            <BookOpen size={25} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-[#123d2a]">
              Communio Nigeria
            </span>
            <span className="text-xs text-emerald-900/70">
              Connect · Learn · Grow
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-slate-700 transition hover:text-emerald-800"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/login"
            className="rounded-full border border-emerald-900/30 px-5 py-2.5 text-sm font-semibold text-[#123d2a] hover:bg-emerald-900/5"
          >
            Log in
          </a>
          <a
            href="/Register"
            className="rounded-full bg-[#123d2a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900"
          >
            Join Network
          </a>
        </div>
        <button
          className="rounded-lg p-2 text-emerald-950 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-emerald-950/10 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium"
              >
                {label}
              </a>
            ))}
            <a href="/login" className="text-sm font-semibold">
              Log in
            </a>
            <a
              href="/Register"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#123d2a] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Join Network
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
