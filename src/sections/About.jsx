
import { motion } from 'framer-motion'
import {
  Heart, Sparkles, Target, Trophy,
  ArrowUpRight, CheckCircle2
} from 'lucide-react'

const benefits = [
  'Supportive fitness environment',
  'Workout plans for your personal goals',
  'Focus on strength and overall wellness',
  'A positive and motivating atmosphere',
]

const stats = [
  { icon: Target, title: 'Your Goals', desc: 'Fitness made personal' },
  { icon: Trophy, title: 'Your Progress', desc: 'Celebrate every milestone' },
  { icon: Heart, title: 'Your Wellness', desc: 'Stronger inside & out' },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFF8FA] py-24 lg:py-32"
      style={{ perspective: '1400px' }}
    >
      {/* Background glow */}
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FAD6E5] blur-[110px] opacity-60" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#FFE3EE] blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[560px]"
            style={{ transformStyle: 'preserve-3d' }}
          >

            {/* Back 3D frame */}
            <motion.div
              animate={{ rotate: [-5, -3, -5], y: [0, -5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-[45px] bg-gradient-to-br from-[#F5A9C7] via-[#F8D0E0] to-[#D71967] shadow-[0_25px_55px_rgba(215,25,103,0.18)]"
              style={{ transform: 'translateZ(-25px) rotate(-4deg)' }}
            />

            {/* Metallic 3D rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -right-8 top-14 z-20 h-28 w-28 rounded-full border-[9px] border-[#EBA1BF] shadow-[inset_3px_3px_8px_rgba(255,255,255,0.9),inset_-3px_-3px_8px_rgba(140,20,70,0.35),0_8px_20px_rgba(180,40,100,0.25)] sm:-right-12"
              style={{
                transform: 'translateZ(55px) rotateX(65deg)',
                background: 'linear-gradient(135deg, #FFE7F0, #D71967, #F9B7D0)',
              }}
            >
              <div className="absolute inset-[5px] rounded-full border border-white/70" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -bottom-5 -left-5 z-20 h-20 w-20 rounded-full border-[7px] border-[#EAB0C8] shadow-[0_8px_25px_rgba(180,40,100,0.25)]"
              style={{
                transform: 'translateZ(45px) rotateY(65deg)',
                background: 'linear-gradient(135deg, #FFF0F6, #D71967)',
              }}
            />

            {/* Main image - unchanged */}
           <div
  className="relative z-10 overflow-hidden rounded-[45px] border-[8px] border-white shadow-[0_30px_70px_rgba(90,25,55,0.20)]"
>
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=85"
                alt="Modern fitness gym interior"
                className="h-[500px] w-full object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#321D2A]/15 via-transparent to-white/20" />

              {/* Image shine */}
              <motion.div
                animate={{ x: ['-120%', '120%'] }}
                transition={{ duration: 5, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </div>

            {/* Floating glass card */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 -right-3 z-30 rounded-3xl border border-white/80 bg-white/75 p-5 shadow-[0_20px_45px_rgba(150,40,90,0.20)] backdrop-blur-xl sm:-right-8 sm:p-6"
              style={{ transform: 'translateZ(75px)' }}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-white bg-gradient-to-br from-[#FFE5EF] to-[#F6B7D0] p-3 shadow-inner">
                  <Heart size={27} fill="#D71967" className="text-[#D71967]" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#321D2A]">
                    Feel Your Best
                  </h3>
                  <p className="text-xs text-[#8A6878]">
                    Every single day ♡
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 3D badge */}
            <motion.div
              animate={{ y: [0, -7, 0], rotate: [12, 16, 12] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute -right-3 -top-9 z-30 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#F34A91] via-[#D71967] to-[#9D104B] text-white shadow-[0_12px_30px_rgba(180,20,85,0.35)] sm:-right-5"
              style={{ transform: 'translateZ(90px)' }}
            >
              <Sparkles size={23} />
              <span className="mt-1 text-[10px] font-black tracking-wide">
                GIRL POWER
              </span>
            </motion.div>

            {/* Small floating sphere */}
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-8 left-16 z-30 h-9 w-9 rounded-full border border-white/80 shadow-[inset_-5px_-5px_9px_rgba(150,20,70,0.3),0_8px_18px_rgba(180,40,100,0.2)]"
              style={{
                transform: 'translateZ(80px)',
                background: 'radial-gradient(circle at 30% 25%, #fff, #F7A7C7 40%, #D71967 100%)',
              }}
            />

          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D71967]/10 bg-white px-5 py-3 text-sm font-bold text-[#C21660] shadow-md shadow-pink-100">
              <Sparkles size={16} />
              GET TO KNOW US
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#321D2A] sm:text-5xl lg:text-[58px]">
              More Than A Gym,
              <br />
              It's Your
              <br />
              <span className="text-[#D71967]">Happy Place.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#765F6B] sm:text-lg">
              Welcome to Pink Gym, where fitness meets confidence.
              We believe every woman deserves a space to become
              stronger, healthier and happier.
            </p>

            <p className="mt-4 leading-7 text-[#765F6B]">
              Whether you're beginning your fitness journey or
              working towards new goals, make every workout
              a step towards a better you.
            </p>

            {/* Benefits */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#D71967]"
                  />
                  <span className="text-sm font-semibold text-[#513849]">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>

            <a
              href="#programs"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#D71967] to-[#B80D55] px-8 py-4 font-bold text-white shadow-[0_12px_25px_rgba(215,25,103,0.25)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(215,25,103,0.35)]"
            >
              Explore Our Programs
              <ArrowUpRight size={20} />
            </a>
          </motion.div>
        </div>

        {/* Bottom cards */}
        <div className="mt-28 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -10, rotateX: 4, scale: 1.025 }}
                className="group relative rounded-3xl border border-white bg-gradient-to-br from-white to-[#FFF0F6] p-7 text-center shadow-[0_15px_35px_rgba(180,50,100,0.09)] transition-shadow hover:shadow-[0_25px_50px_rgba(180,50,100,0.17)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#FFE4EF] to-[#F4B5CE] shadow-[inset_2px_2px_6px_white,0_8px_18px_rgba(180,40,100,0.15)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={30} className="text-[#D71967]" />
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#321D2A]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[#896D7B]">
                  {item.desc}
                </p>

                <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-[#D71967] transition-all duration-500 group-hover:w-1/2" />
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
