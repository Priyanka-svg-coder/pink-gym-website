import { motion } from 'framer-motion'
import {
  Heart, Sparkles, Target, Trophy,
  ArrowUpRight, CheckCircle2
} from 'lucide-react'

const benefits = [
  'Supportive, women-only space',
  'Workout plans for your goals',
  'Focus on strength & wellness',
  'Positive, motivating vibe',
]

const stats = [
  { icon: Target, title: 'Your Goals', desc: 'Fitness made personal' },
  { icon: Trophy, title: 'Your Progress', desc: 'Celebrate every milestone' },
  { icon: Heart, title: 'Your Wellness', desc: 'Stronger inside & out' },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: 'easeOut' },
}

export default function About() {
  return (
    <section id="about" className="bg-[var(--page)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">

          {/* IMAGE */}
          <motion.div {...fadeUp} className="relative mx-auto w-full max-w-[540px]">
            <div
              className="overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(23,23,23,0.14)]
              lg:rounded-[36px]"
            >
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=85"
                alt="Women training inside Pink Gym"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[460px]"
              />
            </div>

            <div
              className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl
              bg-[var(--overlay)] px-4 py-3 shadow-lg backdrop-blur sm:bottom-6 sm:left-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tint)]">
                <Heart size={20} fill="#EC4899" className="text-[#EC4899]" />
              </span>
              <span>
                <span className="block text-sm font-extrabold text-[var(--heading)]">Feel Your Best</span>
                <span className="block text-xs text-[var(--body)]">Every single day</span>
              </span>
            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div {...fadeUp} className="text-center md:text-left">
            <span
              className="inline-flex items-center gap-2 rounded-full bg-[var(--tint)]
              px-4 py-2 text-xs font-bold tracking-wide text-[var(--eyebrow)] sm:text-sm"
            >
              <Sparkles size={15} />
              GET TO KNOW US
            </span>

            <h2
              className="font-script mt-5 text-[32px] font-bold leading-[1.15]
              text-[var(--heading)] sm:text-[42px] lg:text-[50px]"
            >
              More Than a Gym, It&apos;s Your{' '}
              <span className="italic text-[#EC4899]">Happy Place.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-[var(--body)] sm:text-base lg:text-lg lg:leading-8">
              Welcome to Pink Gym, where fitness meets confidence. Whether
              you&apos;re just starting out or chasing new goals, every workout
              here is a step towards a stronger, happier you.
            </p>

            <ul className="mt-7 grid gap-3 text-left sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#EC4899]" />
                  <span className="text-sm font-semibold text-[var(--strong)] sm:text-[15px]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#programs"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#EC4899]
              px-6 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(236,72,153,0.22)]
              transition-colors hover:bg-[#DB2777] sm:px-7 sm:py-3.5 sm:text-base"
            >
              Explore Our Programs
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>

        {/* STATS */}
        <motion.div
          {...fadeUp}
          className="mt-14 grid grid-cols-3 divide-x divide-[var(--line)] rounded-3xl
          border border-[var(--line)] bg-[var(--page-alt)] sm:mt-20"
        >
          {stats.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="px-2 py-5 text-center sm:p-7">
              <span
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl
                bg-[var(--card)] text-[#EC4899] shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl"
              >
                <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-[var(--heading)] sm:mt-4 sm:text-lg">
                {title}
              </h3>
              <p className="mt-1 text-[11px] leading-4 text-[var(--body)] sm:text-sm">
                {desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
