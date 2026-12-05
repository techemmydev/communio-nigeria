import { motion } from "framer-motion";

const levels = [
  { label: "Too weak", color: "bg-red-400" },
  { label: "Weak", color: "bg-orange-400" },
  { label: "Fair", color: "bg-amber-400" },
  { label: "Good", color: "bg-emerald-400" },
  { label: "Strong", color: "bg-emerald-600" },
];

export function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export default function PasswordStrength({ password }) {
  if (!password) return null;
  const score = getStrength(password);
  const { label, color } = levels[score];

  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-emerald-950/10"
          >
            <motion.div
              className={`h-full ${color}`}
              initial={false}
              animate={{
                width: i < score || (score === 0 && i === 0) ? "100%" : "0%",
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-slate-500">
        Password strength: <span className="font-semibold">{label}</span>
      </p>
    </div>
  );
}
