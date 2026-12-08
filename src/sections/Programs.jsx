import { motion } from 'framer-motion'
import { ArrowUpRight, Dumbbell, HeartPulse, Activity, Flame } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const programs = [
  {
    title: 'Strength Training',
    subtitle: 'Build your power',
    description: 'Build strength, improve endurance and feel stronger with every workout.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    icon: Dumbbell,
  },
  {
    title: 'Yoga & Flexibility',
    subtitle: 'Find your balance',
    description: 'Improve flexibility, relax your mind and reconnect with your body.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    icon: HeartPulse,
  },
  {
    title: 'Cardio Fitness',
    subtitle: 'Move with energy',
    description: 'Boost your stamina and energy, and make every movement count.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    icon: Activity,
  },
  {
    title: 'Weight Management',
    subtitle: 'Your goals, your way',
    description: 'Reach your goals with steady workouts and friendly guidance.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
    icon: Flame,
  },
]

export default function Programs() {
  return (
    <section id="programs" className="bg-[var(--page-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="WHAT WE OFFER"
          icon={Dumbbell}
          title="Find Your Fitness,"
          accent="Find Your Power."
          description="Workouts that help you move better, feel stronger and become more confident."
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <motion.article
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border
                border-[var(--line)] bg-[var(--card)] shadow-[0_8px_24px_rgba(236,72,153,0.07)]
                transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(236,72,153,0.14)]
                sm:rounded-3xl"
              >
                <div className="relative h-32 overflow-hidden sm:h-48 lg:h-52">
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform
                    duration-700 group-hover:scale-105"
                  />
                  <span
                    className="absolute left-3 top-3 flex h-9 w-9 items-center
                    justify-center rounded-xl bg-[var(--overlay)] text-[#EC4899] shadow
                    sm:h-10 sm:w-10"
                  >
                    <Icon size={18} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#EC4899] sm:text-xs">
                    {program.subtitle}
                  </p>
                  <h3 className="mt-1 text-[15px] font-extrabold leading-snug text-[var(--heading)] sm:text-lg">
                    {program.title}
                  </h3>
                  <p className="mt-2 hidden flex-1 text-sm leading-6 text-[var(--body)] sm:block">
                    {program.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold
                    text-[#EC4899] hover:underline sm:mt-4 sm:text-sm"
                  >
                    Enquire now <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl
          bg-gradient-to-r from-[#EC4899] to-[#DB2777] px-6 py-7 text-center
          text-white sm:flex-row sm:px-10 sm:text-left"
        >
          <div>
            <h3 className="font-script text-2xl font-bold sm:text-3xl">Ready to feel stronger?</h3>
            <p className="mt-1 text-sm text-white/80 sm:text-base">
              Your next chapter starts with one step.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6
            py-3 text-sm font-bold text-[#EC4899] transition-colors hover:bg-[#FCE7F3]
            sm:text-base"
          >
            Start Your Journey <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
