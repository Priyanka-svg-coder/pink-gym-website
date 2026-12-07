
import { motion } from "framer-motion";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";

const plans = [
  {
    id: "01",
    name: "STARTER",
    subtitle: "Your fitness journey begins here.",
    price: "999",
    duration: "/ month",
    features: [
      "Gym access",
      "Basic workout guidance",
      "Cardio equipment access",
      "Locker facility",
    ],
    featured: false,
  },
  {
    id: "02",
    name: "UNLIMITED",
    subtitle: "For the woman who means business.",
    price: "1,499",
    duration: "/ month",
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
    id: "03",
    name: "ELITE",
    subtitle: "A little extra care. A lot more results.",
    price: "2,499",
    duration: "/ month",
    features: [
      "Everything in Unlimited",
      "Personal trainer sessions",
      "Customized diet plan",
      "Progress tracking",
      "Priority class booking",
    ],
    featured: false,
  },
];

export default function Membership() {
  return (
    <section
      id="membership"
      className="relative overflow-hidden bg-[#FFF5E9] px-5 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 inline-block rounded-full border border-[#D9435B]/30 px-4 py-2 text-xs font-bold tracking-[0.2em] text-[#D9435B]">
              MEMBERSHIP & PRICING
            </span>

            <h2 className="text-5xl font-black leading-[1.05] tracking-tight text-[#29221F] md:text-7xl">
              YOUR GOALS.
              <br />
              <span className="text-[#D9435B]">YOUR PLAN.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#76645E]">
            Great things happen when you invest in yourself.
            Choose a membership that moves with your goals.
          </p>
        </motion.div>

        {/* Membership Plans */}
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -9 }}
              className={`relative flex flex-col overflow-hidden rounded-[28px] p-7 transition-colors duration-300 md:p-9 ${
                plan.featured
                  ? "bg-[#D9435B] text-white shadow-2xl shadow-[#D9435B]/20 lg:scale-[1.04]"
                  : "border border-[#E9D6CB] bg-[#FFFAF4] text-[#29221F]"
              }`}
            >
              {plan.featured && (
                <div className="absolute right-6 top-6 flex items-center gap-1 rounded-full bg-[#FFF0D9] px-3 py-2 text-[10px] font-black tracking-widest text-[#D9435B]">
                  <Sparkles size={12} />
                  MOST POPULAR
                </div>
              )}

              <span
                className={`mb-8 text-xs font-bold tracking-[0.25em] ${
                  plan.featured ? "text-white/60" : "text-[#D9435B]"
                }`}
              >
                PLAN {plan.id}
              </span>

              <h3 className="text-3xl font-black tracking-tight">
                {plan.name}
              </h3>

              <p
                className={`mt-3 min-h-12 text-sm leading-6 ${
                  plan.featured ? "text-white/75" : "text-[#87756E]"
                }`}
              >
                {plan.subtitle}
              </p>

              <div className="my-8 border-y border-current/15 py-7">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">₹</span>
                  <span className="text-5xl font-black tracking-tight">
                    {plan.price}
                  </span>
                </div>
                <span
                  className={`mt-2 block text-xs ${
                    plan.featured ? "text-white/70" : "text-[#9B8981]"
                  }`}
                >
                  {plan.duration}
                </span>
              </div>

              <p className="mb-5 text-xs font-black tracking-[0.15em]">
                WHAT'S INCLUDED
              </p>

              <ul className="mb-10 flex flex-1 flex-col gap-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        plan.featured
                          ? "bg-white/20"
                          : "bg-[#FADCE5]"
                      }`}
                    >
                      <Check
                        size={14}
                        className={
                          plan.featured ? "text-white" : "text-[#D9435B]"
                        }
                      />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`group flex items-center justify-between rounded-full px-6 py-4 text-sm font-black transition-all duration-300 ${
                  plan.featured
                    ? "bg-[#FFF0D9] text-[#D9435B] hover:bg-white"
                    : "bg-[#29221F] text-white hover:bg-[#D9435B]"
                }`}
              >
                CHOOSE THIS PLAN
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="mt-12 text-center text-xs tracking-wide text-[#9B8981]">
          YOUR JOURNEY. YOUR PACE. YOUR STRONGEST SELF.
        </p>
      </div>
    </section>
  );
}
