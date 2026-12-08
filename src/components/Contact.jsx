import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Clock3, MessageCircle } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import { site, whatsappLink } from "../siteConfig";

const goals = ["Weight loss", "Strength", "Yoga & flexibility", "General fitness"];

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--page-alt)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--placeholder)] focus:border-[#EC4899] focus:bg-[var(--card)] focus:ring-4 focus:ring-[#EC4899]/10";

// Enquiry form that opens WhatsApp with the details filled in.
export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", goal: goals[0] });

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const message = `Hi Pink Gym! I'm ${form.name}. I'm interested in ${form.goal.toLowerCase()}. Please call me on ${form.phone}.`;
    window.open(whatsappLink(message), "_blank", "noopener");
  };

  return (
    <section id="contact" className="bg-[var(--page)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="YOUR NEXT CHAPTER"
          icon={MessageCircle}
          title="Ready to Feel"
          accent="Stronger?"
          description="Tell us a little about you and we'll get back to you on WhatsApp. Let's build a stronger you, together."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-[0_15px_45px_rgba(236,72,153,0.10)] sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-[var(--heading)]">Your name</span>
                <input required value={form.name} onChange={update("name")} placeholder="e.g. Priya" className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-[var(--heading)]">Phone number</span>
                <input
                  required
                  type="tel"
                  inputMode="tel"
                  pattern="[0-9+\s-]{10,15}"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="e.g. 98765 43210"
                  className={inputClass}
                />
              </label>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-bold text-[var(--heading)]">Your goal</legend>
              <div className="flex flex-wrap gap-2">
                {goals.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setForm({ ...form, goal })}
                    aria-pressed={form.goal === goal}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      form.goal === goal
                        ? "bg-[#EC4899] text-white"
                        : "border border-[var(--line)] bg-[var(--page-alt)] text-[var(--body)] hover:border-[#EC4899]/60 hover:text-[var(--heading)]"
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EC4899] py-3.5 font-bold text-white shadow-[0_10px_25px_rgba(236,72,153,0.22)] transition-colors hover:bg-[#DB2777]"
            >
              <WhatsAppIcon size={19} /> Send on WhatsApp
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-[#EC4899] to-[#DB2777] p-6 text-white sm:p-8"
          >
            <p className="font-script text-3xl font-bold">You got this.</p>
            <p className="text-sm leading-6 text-white/80">
              Prefer to talk? Reach us directly, we&apos;d love to hear from you.
            </p>

            <a href={site.phoneLink} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/20">
              <Phone size={20} />
              <span>
                <span className="block text-xs text-white/70">Call us</span>
                <span className="font-bold">{site.phoneDisplay}</span>
              </span>
            </a>

            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <Clock3 size={20} className="shrink-0" />
              <span className="text-sm">
                {site.hours.map((h) => (
                  <span key={h.days} className="block">
                    <span className="text-white/70">{h.days}:</span> <span className="font-bold">{h.time}</span>
                  </span>
                ))}
              </span>
            </div>

            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/20"
            >
              <InstagramIcon size={20} />
              <span className="font-bold">Follow us on Instagram</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
