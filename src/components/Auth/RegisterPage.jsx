import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import AuthLayout from "../AuthComponent/AuthLayout";
import { SelectField, TextField } from "../AuthComponent/FormFields.jsx";
import PasswordStrength, {
  getStrength,
} from "../AuthComponent/PasswordStrength.jsx";

// Replace with your real list
const seminaries = [
  "Bigard Memorial Seminary, Ikot-Ekpene",
  "Seat of Wisdom Seminary, Owerri",
  "St. Joseph's Major Seminary, Ikot-Ekpene",
  "St. Thomas Aquinas Seminary, Makurdi",
  "Good Shepherd Major Seminary, Kaduna",
  "Other",
];

const years = [
  "Propaedeutic",
  "Philosophy Year 1",
  "Philosophy Year 2",
  "Philosophy Year 3",
  "Theology Year 1",
  "Theology Year 2",
  "Theology Year 3",
  "Theology Year 4",
];

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    seminary: "",
    year: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(false);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setErrors((er) => ({ ...er, [name]: "" }));
    setServerError("");
  };

  function validate() {
    const er = {};
    if (form.fullName.trim().length < 3) er.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      er.email = "Enter a valid email address.";
    if (!form.seminary) er.seminary = "Select your seminary.";
    if (!form.year) er.year = "Select your year of formation.";
    if (form.password.length < 8) er.password = "Use at least 8 characters.";
    else if (getStrength(form.password) < 2)
      er.password = "Add uppercase letters, numbers or symbols.";
    if (form.confirm !== form.password) er.confirm = "Passwords do not match.";
    if (!form.terms) er.terms = "You must accept the terms to continue.";
    return er;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setLoading(true);
    try {
      // TODO: connect to your Express backend
      // const res = await fetch("/api/auth/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     fullName: form.fullName,
      //     email: form.email,
      //     seminary: form.seminary,
      //     year: form.year,
      //     password: form.password,
      //   }),
      // });
      // if (!res.ok) throw new Error((await res.json()).message || "Registration failed");
      await new Promise((r) => setTimeout(r, 1000)); // fake delay
      setDone(true);
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title={done ? "You're in" : "Join the community"}
      subtitle={
        done
          ? "Your account has been created."
          : "Create your account and connect with seminarians across Nigeria."
      }
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-emerald-900 hover:text-emerald-700"
          >
            Sign in
          </Link>
        </>
      }
    >
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-emerald-950/10 bg-emerald-50/70 p-8 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 15,
                delay: 0.1,
              }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#123d2a] text-[#e7c66f]"
            >
              <CheckCircle2 size={32} />
            </motion.span>
            <h2 className="mt-5 font-display text-2xl font-semibold text-[#123d2a]">
              Welcome, {form.fullName.split(" ")[0]}!
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              We've sent a confirmation to <strong>{form.email}</strong>. Please
              verify your email, then sign in.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#123d2a] px-6 py-3 text-sm font-bold text-white hover:bg-[#0b2e20]"
            >
              Go to sign in <ArrowRight size={16} />
            </Link>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            {serverError && (
              <motion.div
                role="alert"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {serverError}
              </motion.div>
            )}

            <TextField
              id="fullName"
              name="fullName"
              label="Full name"
              icon={User}
              placeholder="e.g. Michael Adebayo"
              autoComplete="name"
              value={form.fullName}
              onChange={update}
              error={errors.fullName}
            />

            <TextField
              id="email"
              name="email"
              type="email"
              label="Email address"
              icon={Mail}
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={update}
              error={errors.email}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                id="seminary"
                name="seminary"
                label="Seminary"
                placeholder="Select seminary"
                options={seminaries}
                value={form.seminary}
                onChange={update}
                error={errors.seminary}
              />
              <SelectField
                id="year"
                name="year"
                label="Year of formation"
                placeholder="Select year"
                options={years}
                value={form.year}
                onChange={update}
                error={errors.year}
              />
            </div>

            <div>
              <TextField
                id="password"
                name="password"
                type="password"
                label="Password"
                icon={Lock}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                value={form.password}
                onChange={update}
                error={errors.password}
              />
              <PasswordStrength password={form.password} />
            </div>

            <TextField
              id="confirm"
              name="confirm"
              type="password"
              label="Confirm password"
              icon={Lock}
              placeholder="Repeat your password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={update}
              error={errors.confirm}
            />

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  name="terms"
                  checked={form.terms}
                  onChange={update}
                  className="mt-1 h-4 w-4 rounded border-emerald-950/20 accent-[#123d2a]"
                />
                <span>
                  I agree to the{" "}
                  <a
                    href="#"
                    className="font-semibold text-emerald-900 hover:underline"
                  >
                    Community Guidelines
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="font-semibold text-emerald-900 hover:underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              {errors.terms && (
                <p role="alert" className="mt-1.5 text-xs text-red-600">
                  {errors.terms}
                </p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d2a] py-3.5 text-sm font-bold text-white transition hover:bg-[#0b2e20] disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" /> Creating
                  account...
                </>
              ) : (
                <>
                  Create account <ArrowRight size={17} />
                </>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
