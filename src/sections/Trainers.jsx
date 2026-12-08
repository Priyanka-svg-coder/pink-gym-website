import { motion } from "framer-motion";
import { Award, Users } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const trainers = [
  {
    name: "Aanya Sharma",
    role: "Strength & Performance",
    experience: "6 years",
    quote: "Building strength and consistency, one session at a time.",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Riya Malhotra",
    role: "Yoga & Mindful Movement",
    experience: "5 years",
    quote: "A calm mind makes a strong body.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Meera Khanna",
    role: "Functional Fitness",
    experience: "4 years",
    quote: "Train for real life: move better, feel better.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="bg-[var(--page)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="THE PEOPLE BEHIND THE PROGRESS"
          icon={Users}
          title="Meet Your"
          accent="Strength Circle."
          description="Great transformations start with the right people. Meet the energy, guidance and motivation behind every stronger you."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer, index) => (
            <motion.article
              key={trainer.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] shadow-[0_8px_24px_rgba(236,72,153,0.07)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(236,72,153,0.14)] ${
                index === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-full" : ""
              }`}
            >
              <div className="relative h-64 overflow-hidden sm:h-72">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--overlay)] px-3 py-1.5 text-xs font-bold text-[#EC4899] shadow">
                  <Award size={14} /> {trainer.experience}
                </span>
              </div>

              <div className="p-5 text-center">
                <h3 className="font-script text-2xl font-bold text-[var(--heading)]">{trainer.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.15em] text-[#EC4899]">
                  {trainer.role}
                </p>
                <p className="mt-3 text-sm italic leading-6 text-[var(--body)]">“{trainer.quote}”</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-script mt-10 text-center text-2xl font-bold text-[var(--heading)] sm:text-3xl"
        >
          The right energy <span className="italic text-[#EC4899]">changes everything.</span>
        </motion.p>
      </div>
    </section>
  );
}
