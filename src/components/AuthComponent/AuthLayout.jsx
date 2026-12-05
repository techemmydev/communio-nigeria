import { motion } from "framer-motion";
import { BookOpen, Church, Users } from "lucide-react";
import { Link } from "react-router";

const points = [
  { icon: Church, text: "Grow in faith with brothers in formation" },
  { icon: BookOpen, text: "Access prayers, readings and talks" },
  { icon: Users, text: "Connect with seminaries across Nigeria" },
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel (hidden on small screens) */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#123d2a] to-[#0b2e20] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#e7c66f]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
        />

        <Link to="/" className="relative flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-[#e7c66f]">
            <BookOpen size={20} />
          </span>
          <span className="font-display text-lg font-bold">
            Communio Nigeria
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#e7c66f]">
            United in Christ
          </p>
          <h2 className="mt-4 max-w-md font-display text-4xl font-semibold leading-tight">
            A community without distance.
          </h2>
          <ul className="mt-10 space-y-5">
            {points.map(({ icon: Icon, text }, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                className="flex items-center gap-4 text-white/80"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#e7c66f]">
                  <Icon size={18} />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <p className="relative text-xs text-white/50">
          Faith · Formation · Fraternity
        </p>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center bg-white px-5 py-12 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <Link
            to="/"
            className="mb-8 flex items-center gap-2 font-display font-bold text-[#123d2a] lg:hidden"
          >
            <BookOpen size={20} className="text-amber-600" />
            Communio Nigeria
          </Link>

          <h1 className="font-display text-3xl font-semibold text-[#123d2a] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 leading-7 text-slate-600">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-8 text-center text-sm text-slate-600">{footer}</p>
        </motion.div>
      </main>
    </div>
  );
}
