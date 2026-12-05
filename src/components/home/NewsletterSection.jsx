import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail } from "lucide-react";
import Reveal from "./Reveal";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    try {
      // TODO: connect to your backend or a service (Formspree, Mailchimp, etc.)
      // await fetch("/api/subscribe", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email }),
      // });
      await new Promise((r) => setTimeout(r, 800)); // fake delay for now
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section className="px-5 py-20 lg:px-8">
      <Reveal className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-emerald-950/10 bg-emerald-50/70 p-8 text-center sm:p-14">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#123d2a] text-[#e7c66f]">
            <Mail size={24} />
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold text-[#123d2a] sm:text-4xl">
            Stay connected with the community.
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            Get event announcements, daily reflections and formation resources
            in your inbox. No spam, unsubscribe anytime.
          </p>

          <div className="mx-auto mt-8 max-w-lg">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 rounded-full bg-white py-4 font-semibold text-emerald-900 shadow-sm"
                >
                  <CheckCircle2 className="text-emerald-600" size={22} />
                  Thank you! You're subscribed.
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col gap-3 sm:flex-row"
                  noValidate
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Your email address"
                    aria-label="Email address"
                    className="flex-1 rounded-full border border-emerald-950/15 bg-white px-6 py-3.5 text-sm outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="rounded-full bg-[#123d2a] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#0b2e20] disabled:opacity-60"
                  >
                    {status === "loading" ? "Subscribing..." : "Subscribe"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {status === "error" && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {message}
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
