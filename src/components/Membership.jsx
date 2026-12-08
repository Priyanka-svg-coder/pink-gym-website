import { motion } from "framer-motion";
import { Check, ArrowUpRight, Sparkles, Crown } from "lucide-react";
import SectionHeading from "./SectionHeading";

const plans = [
  {
    name: "Starter",
    subtitle: "Your fitness journey begins here.",
    price: "999",
    features: [
      "Gym access",
      "Basic workout guidance",
      "Cardio equipment",
      "Locker facility",
    ],
    featured: false,
  },
  {
    name: "Unlimited",
    subtitle: "For the woman who means business.",
    price: "1,499",
    features: [
      "Unlimited gym access",
      "Personal workout plan",
      "Group fitness classes",
      "Nutrition guidance",
      "Trainer assistance",
    ],
    featured: true,
  },
  {
    name: "Elite",
    subtitle: "A little extra care, a lot more results.",
    price: "2,499",
    features: [
      "Everything in Unlimited",
      "Personal trainer sessions",
      "Customised diet plan",
      "Progress tracking",
      "Priority class booking",
    ],
    featured: false,
  },
];

export default function Membership() {
  return (
    <section id="membership" className="bg-[var(--page-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="MEMBERSHIP & PRICING"
          icon={Crown}
          title="Your Goals,"
          accent="Your Plan."
          description="Great things happen when you invest in yourself. Pick a plan that moves with your goals."
        />

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-7 ${
                plan.featured
                  ? "bg-gradient-to-b from-[#EC4899] to-[#DB2777] text-white shadow-[0_18px_40px_rgba(236,72,153,0.28)] md:-my-3 md:py-9"
                  : "border border-[var(--line)] bg-[var(--card)] text-[var(--heading)] shadow-[0_8px_24px_rgba(236,72,153,0.06)]"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--btn-dark)] px-3 py-1.5 text-[11px] font-bold tracking-wide text-white">
                  <Sparkles size={12} /> MOST POPULAR
                </span>
              )}

              <h3 className="font-script text-2xl font-bold">{plan.name}</h3>
              <p
                className={`mt-1 text-sm ${
                  plan.featured ? "text-white/80" : "text-[var(--body)]"
                }`}
              >
                {plan.subtitle}
              </p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-xl font-bold">₹</span>
                <span className="text-4xl font-extrabold tracking-tight">
                  {plan.price}
                </span>
                <span
                  className={`ml-1 text-sm ${
                    plan.featured ? "text-white/75" : "text-[var(--muted)]"
                  }`}
                >
                  / month
                </span>
              </div>

              <div
                className={`my-5 h-px ${
                  plan.featured ? "bg-white/20" : "bg-[var(--tint)]"
                }`}
              />

              <ul className="flex flex-1 flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        plan.featured ? "bg-white/20" : "bg-[var(--tint)]"
                      }`}
                    >
                      <Check
                        size={12}
                        strokeWidth={3}
                        className={plan.featured ? "text-white" : "text-[#EC4899]"}
                      />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
                  plan.featured
                    ? "bg-white text-[#EC4899] hover:bg-[#FCE7F3]"
                    : "bg-[var(--btn-dark)] text-white hover:bg-[#EC4899]"
                }`}
              >
                Choose {plan.name}
                <ArrowUpRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-[var(--muted)]">
          Not sure which plan fits you? Talk to us and we’ll help you choose.
        </p>
      </div>
    </section>
  );
}
