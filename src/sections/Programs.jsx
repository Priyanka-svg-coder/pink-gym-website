
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Dumbbell, HeartPulse, Activity, Flame } from 'lucide-react'

const programs = [
  {
    number: '01',
    title: 'Strength Training',
    subtitle: 'BUILD YOUR POWER',
    description: 'Build strength, improve endurance and feel stronger with every workout.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
    icon: Dumbbell,
    color: '#D71967',
  },
  {
    number: '02',
    title: 'Yoga & Flexibility',
    subtitle: 'FIND YOUR BALANCE',
    description: 'Improve flexibility, relax your mind and reconnect with your body.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85',
    icon: HeartPulse,
    color: '#A65A91',
  },
  {
    number: '03',
    title: 'Cardio Fitness',
    subtitle: 'MOVE WITH ENERGY',
    description: 'Improve stamina, boost energy and make every movement count.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85',
    icon: Activity,
    color: '#E58A4F',
  },
  {
    number: '04',
    title: 'Weight Management',
    subtitle: 'YOUR GOALS, YOUR WAY',
    description: 'Work towards your fitness goals with consistent workouts and guidance.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85',
    icon: Flame,
    color: '#D71967',
  },
]

function ProgramCard({ program, index }) {
  const Icon = program.icon

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [9, -9]),
    { stiffness: 180, damping: 18 }
  )

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-9, 9]),
    { stiffness: 180, damping: 18 }
  )

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -12, scale: 1.025 }}
      className="group relative rounded-[28px] bg-white
        border border-[#F5DCE7]
        shadow-[0_18px_40px_rgba(190,50,110,0.10)]
        hover:shadow-[0_30px_65px_rgba(190,50,110,0.23)]
        transition-shadow duration-500"
    >
      {/* Image */}
      <div
        className="relative h-[270px] overflow-hidden rounded-t-[28px]"
        style={{ transform: 'translateZ(22px)' }}
      >
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          className="w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t
          from-[#28101E]/75 via-transparent to-white/10" />

        <span className="absolute top-5 left-5
          bg-white/90 backdrop-blur-xl text-[#D71967]
          text-xs font-black px-4 py-2 rounded-full
          shadow-lg">
          {program.number}
        </span>

        <motion.div
          whileHover={{ rotate: 12, scale: 1.12 }}
          className="absolute top-5 right-5 flex h-12 w-12
            items-center justify-center rounded-2xl
            border border-white/50 bg-white/20
            text-white backdrop-blur-xl shadow-xl"
        >
          <Icon size={23} />
        </motion.div>

        <div className="absolute bottom-5 left-5 text-white"
          style={{ transform: 'translateZ(25px)' }}>
          <span className="text-xs tracking-[2px] font-bold">
            {program.subtitle}
          </span>
        </div>

        {/* Glossy overlay */}
        <div className="pointer-events-none absolute inset-0
          bg-gradient-to-br from-white/25 via-transparent to-transparent
          opacity-60" />
      </div>

      {/* Content */}
      <div
        className="relative p-6"
        style={{ transform: 'translateZ(16px)' }}
      >
        <h3 className="text-xl font-extrabold text-[#321D2A]">
          {program.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#806B77] min-h-[78px]">
          {program.description}
        </p>

        <a
          href="#contact"
          className="mt-5 inline-flex items-center gap-2
            text-[#D71967] font-bold text-sm"
        >
          Enquire Now
          <ArrowUpRight size={19}
            className="transition-transform duration-300
            group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0
        rounded-full bg-[#D71967]
        transition-all duration-500 group-hover:w-full" />
    </motion.article>
  )
}

export default function Programs() {
  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-[#FFF7FA] py-24 lg:py-32"
      style={{ perspective: '1400px' }}
    >
      <div className="absolute -right-32 top-20 h-96 w-96
        rounded-full bg-[#FFE0EC] blur-[110px]" />

      <div className="absolute -left-32 bottom-0 h-80 w-80
        rounded-full bg-[#FADCE8] blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2
            rounded-full border border-[#D71967]/15
            bg-white px-5 py-3 text-sm font-bold text-[#C21660]
            shadow-lg shadow-pink-100">
            <Dumbbell size={17} />
            WHAT WE OFFER
          </span>

          <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl
            font-extrabold text-[#321D2A] tracking-tight leading-tight">
            Find Your
            <span className="text-[#D71967]"> Fitness.</span>
            <br />
            Find Your Power.
          </h2>

          <p className="mt-5 text-[#806B77] text-base
            sm:text-lg leading-8">
            Explore workouts that help you move better,
            feel stronger and become more confident.
          </p>
        </motion.div>

        {/* 3D Cards */}
        <div
          className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: '1400px' }}
        >
          {programs.map((program, index) => (
            <ProgramCard
              key={program.number}
              program={program}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-16 overflow-hidden rounded-[30px]
            border border-white/70 bg-gradient-to-r
            from-[#FADCE8] via-[#FCEAF1] to-white
            p-8 shadow-[0_20px_50px_rgba(190,50,110,0.10)]
            md:p-10"
        >
          <div className="absolute -right-10 -top-16 h-48 w-48
            rounded-full border-[25px] border-white/40" />

          <div className="relative flex flex-col items-center
            justify-between gap-6 md:flex-row">
            <div>
              <h3 className="text-2xl md:text-3xl
                font-extrabold text-[#321D2A]">
                Ready to feel stronger?
              </h3>
              <p className="mt-2 text-[#806B77]">
                Your next chapter starts with one step.
              </p>
            </div>

            <a
              href="#contact"
              className="shrink-0 flex items-center gap-3
                rounded-xl bg-[#D71967] px-8 py-4
                font-bold text-white shadow-xl
                shadow-pink-200 transition-all
                hover:-translate-y-1 hover:shadow-pink-300"
            >
              Start Your Journey
              <ArrowUpRight size={20} />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
