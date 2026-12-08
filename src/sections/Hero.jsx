import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, PlayCircle, ShieldCheck,
  UserRound, Dumbbell, Heart
} from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Women Only',
    description: 'A safe, judgment-free space'
  },
  {
    icon: UserRound,
    title: 'Expert Trainers',
    description: 'Guidance you can trust'
  },
  {
    icon: Dumbbell,
    title: 'Personal Plans',
    description: 'Built around your goals'
  },
  {
    icon: Heart,
    title: 'Open 24/7',
    description: 'Train on your schedule'
  }
]

const slides = [
  {
    src: '/pink-gym-hero-2.jpg',
    alt: 'Woman training with a dumbbell at Pink Gym',
    position: '55% 30%',
  },
  {
    src: '/pink-gym-hero.jpg',
    alt: 'Inside Pink Gym with fitness equipment',
    position: '50% 40%',
  },
]

const SLIDE_MS = 5000

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setTimeout(
      () => setCurrent((i) => (i + 1) % slides.length),
      SLIDE_MS
    )
    return () => clearTimeout(timer)
  }, [current])

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--page-alt)] pt-[78px]"
    >
      {/* Decorative background */}
      <div
        className="pointer-events-none absolute -left-32 top-32 h-72 w-72
        rounded-full bg-[var(--tint-strong)] opacity-50 blur-3xl"
      />

      <div className="relative">
      <div
        className="relative z-10 mx-auto max-w-[1400px] px-5 pb-8 pt-8
        sm:px-8 md:grid md:min-h-[520px] md:grid-cols-2 md:items-center
        md:pb-20 md:pt-10 lg:min-h-[560px] lg:px-12"
      >
        {/* LEFT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-center text-center"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full
            bg-[var(--tint-strong)] px-4 py-2 text-xs font-bold text-[var(--eyebrow)]
            sm:text-sm"
          >
            <Heart size={16} fill="currentColor" />
            Women-Only Gym · Modinagar, UP
          </motion.span>

          <motion.h1
            variants={item}
            className="font-script mt-5 text-balance text-[36px] font-bold
            leading-[1.12] tracking-[-0.5px] text-[var(--heading)]
            sm:text-[50px] lg:text-[58px] xl:text-[66px]"
          >
            Fitness, Strength &amp; Confidence for{' '}
            <span className="whitespace-nowrap italic text-[#EC4899]">
              Every Woman
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-[480px] text-[15px] leading-7
            text-[var(--body)] sm:text-base lg:text-lg"
          >
            Your fitness journey deserves the right space. Build strength,
            boost your health and feel more confident at The Pink Gym.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            <a
              href="#membership"
              className="group flex items-center gap-2 rounded-xl
              bg-[#EC4899] px-6 py-3 text-sm font-bold text-white
              shadow-[0_10px_25px_rgba(236,72,153,0.25)]
              transition-all duration-300 hover:-translate-y-0.5
              hover:bg-[#DB2777] sm:px-7 sm:py-3.5 sm:text-base"
            >
              Join Now
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#about"
              className="flex items-center gap-2 rounded-xl border-2
              border-[#F9A8D4] px-5 py-3 text-sm font-bold text-[var(--heading)]
              transition-all hover:border-[#EC4899] hover:bg-white
              sm:px-6 sm:py-3.5 sm:text-base"
            >
              <PlayCircle size={20} className="text-[#EC4899]" />
              Discover Pink Gym
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="font-script mt-6 text-lg font-semibold italic text-[#EC4899]
            sm:text-xl"
          >
            Stronger. Healthier. Happier. ♡
          </motion.p>
        </motion.div>

      </div>

        {/* RIGHT HERO IMAGE: full-bleed slideshow, faded only on the text side */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-fade relative h-[320px] w-full sm:h-[400px]
          md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2"
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={slides[current].src}
              src={slides[current].src}
              alt={slides[current].alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: slides[current].position }}
            />
          </AnimatePresence>

          {/* Slide dots (sit above the feature strip, which overlaps the photo) */}
          <div className="absolute bottom-14 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:bottom-16">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`h-2 rounded-full shadow transition-all duration-300 ${
                  i === current ? 'w-6 bg-[#EC4899]' : 'w-2 bg-white/80 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* FEATURE STRIP */}
      <div className="relative z-20 mx-auto -mt-10 max-w-[1300px] px-5 pb-10 sm:px-8 md:-mt-12">
        <div
          className="grid grid-cols-2 rounded-3xl border border-[var(--line)]
          bg-[var(--overlay)] shadow-[0_15px_50px_rgba(236,72,153,0.13)]
          backdrop-blur-xl lg:grid-cols-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group p-4 text-center sm:p-6
                  border-[var(--line)]
                  ${index % 2 === 0 ? 'border-r' : ''}
                  ${index < 2 ? 'border-b lg:border-b-0' : ''}
                  ${index === 1 ? 'lg:border-r' : ''}`}
              >
                <Icon
                  strokeWidth={1.9}
                  className="mx-auto h-7 w-7 text-[#EC4899]
                  transition-transform duration-300 group-hover:scale-110
                  sm:h-9 sm:w-9"
                />
                <h3 className="mt-2 text-sm font-extrabold text-[var(--heading)] sm:text-lg">
                  {feature.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--body)] sm:text-sm">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
