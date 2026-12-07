
import { motion } from 'framer-motion'
import Dumbbell3D from "../components/Dumbbell3D";
import {
  ArrowRight, PlayCircle, ShieldCheck,
  UserRound, Dumbbell, Heart
} from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Women Focused',
    description: 'A safe and supportive space'
  },
  {
    icon: UserRound,
    title: 'Expert Trainers',
    description: 'Guidance you can trust'
  },
  {
    icon: Dumbbell,
    title: 'Personalized Plans',
    description: 'For your unique goals'
  },
  {
    icon: Heart,
    title: 'Overall Wellness',
    description: 'Stronger body, happier mind'
  }
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 }
  }
}

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' }
  }
}

export default function Hero() {
  return (
    <section id="home"
      className="relative overflow-hidden bg-[#FFF0F6] pt-[78px]">

      {/* Decorative background */}
      <div className="absolute -left-32 top-40 w-80 h-80
        bg-[#FFD3E6] rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-[1600px] mx-auto
        grid lg:grid-cols-[46%_54%] min-h-[650px]">

        {/* LEFT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col justify-center
          px-6 sm:px-12 lg:pl-20 py-14 lg:py-16">

          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2
              bg-[#F9CFE1] text-[#BA145A] rounded-full
              px-5 py-3 text-sm font-bold">
              <Heart size={18} fill="currentColor" />
              Women's Fitness Studio
            </span>
          </motion.div>

          <motion.h1 variants={item}
            className="mt-7 text-[43px] sm:text-6xl
            lg:text-[65px] xl:text-[76px]
            leading-[1.06] tracking-[-2.8px]
            font-black text-[#241522]">
            Fitness, Strength &
            <br />
            Confidence for
            <br />
            <span className="relative inline-block text-[#D71967]">
              Every Woman.
              <span className="absolute -bottom-2 left-0
                w-full h-[5px] bg-[#D71967]
                rounded-full rotate-[-2deg]" />
            </span>
          </motion.h1>

          <motion.p variants={item}
            className="mt-8 max-w-[520px] text-[#66525E]
            text-base sm:text-lg leading-8">
            Your fitness journey deserves the right space.
            Build strength, improve your health and discover
            a more confident version of yourself at Pink Gym.
          </motion.p>

          <motion.div variants={item}
            className="flex flex-wrap gap-4 mt-8">

            <a href="#membership"
              className="group flex items-center gap-3
              bg-[#DF176D] text-white px-8 py-4
              rounded-xl font-bold text-base
              shadow-[0_10px_25px_rgba(223,23,109,0.25)]
              hover:-translate-y-1 hover:shadow-xl
              transition-all duration-300">
              Join Now
              <ArrowRight size={20}
                className="group-hover:translate-x-1 transition" />
            </a>

            <a href="#about"
              className="flex items-center gap-2
              border-2 border-[#E7A6C2] text-[#382332]
              px-6 py-4 rounded-xl font-bold
              hover:bg-white hover:border-[#D71967]
              transition-all">
              <PlayCircle size={22} className="text-[#D71967]" />
              Discover Pink Gym
            </a>
          </motion.div>

          <motion.div variants={item}
            className="mt-9 text-[#D71967] text-2xl
            font-semibold italic"
            style={{ fontFamily: 'cursive' }}>
            Stronger. Healthier. Happier. ♡
          </motion.div>
        </motion.div>

        
{/* RIGHT HERO IMAGE */}
<div className="relative min-h-[480px] lg:min-h-[650px] w-full">

  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    className="relative w-full h-[480px] lg:h-[650px]
    overflow-hidden rounded-tl-[180px] lg:rounded-tl-[260px]
    border-l-[9px] border-[#F5A2C4]"
  >

    <img
      src="/pink-gym-hero.jpg"
      alt="Pink Gym interior with fitness equipment and workout"
      className="absolute inset-0 w-full h-full
      object-cover object-center"
      style={{
        objectPosition: '50% 40%',
      }}
    />

    {/* Light overlay only */}
    <div className="absolute inset-0
      bg-gradient-to-t from-[#341324]/20
      via-transparent to-transparent pointer-events-none" />

    {/* Floating card */}
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      className="absolute bottom-8 left-7 z-10
      bg-white/95 rounded-2xl p-4
      shadow-2xl"
    >
      <div className="flex items-center gap-3">
        <Dumbbell className="text-[#D71967]" size={30}/>
        <div>
          <h3 className="font-extrabold text-[#321D2A]">
            PINK GYM
          </h3>
          <p className="text-xs text-gray-500">
            Stronger Every Day
          </p>
        </div>
      </div>
    </motion.div>

  </motion.div>
</div>

      </div>

      {/* FEATURE STRIP */}
      <div className="max-w-[1380px] mx-auto px-5
        relative z-20 lg:-mt-1 pb-12">

        <div className="bg-white/95 backdrop-blur-xl
          rounded-[28px] border border-white
          shadow-[0_15px_50px_rgba(184,49,104,0.13)]
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
          divide-y sm:divide-y-0 sm:divide-x
          divide-[#F2D8E4]">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -7, scale: 1.02 }}
                className="p-7 text-center group cursor-default">

                <Icon size={40}
                  strokeWidth={1.9}
                  className="mx-auto text-[#D71967]
                  group-hover:scale-110 transition-transform duration-300" />

                <h3 className="mt-3 text-lg font-extrabold
                  text-[#271824]">
                  {feature.title}
                </h3>

                <p className="mt-1 text-sm text-[#806A76]">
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
