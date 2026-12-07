
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Dumbbell, Heart, Sparkles, Zap } from "lucide-react";

export default function Experience3D() {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 20,
  });

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (event) => {
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF0F6] py-24 md:py-32">
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#F8B8D2]/40 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#F5A5C7]/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D41468]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D41468]">
            <Sparkles size={14} />
            Your fitness journey
          </span>

          <h2 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight text-[#321D2A] md:text-6xl">
            Strong Looks
            <br />
            <span className="text-[#D41468]">Good On You.</span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#765D6D]">
            More than a workout. A space to challenge yourself, build
            confidence and become stronger with every step.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D41468] px-7 py-4 font-bold text-white shadow-xl shadow-pink-300/50 transition hover:-translate-y-1 hover:bg-[#B90E56]"
            >
              Start Your Journey
              <ArrowUpRight size={19} className="transition group-hover:rotate-45" />
            </a>

            <a
              href="#programs"
              className="rounded-full border border-[#D41468]/30 bg-white px-7 py-4 font-bold text-[#321D2A] transition hover:bg-[#FADCE8]"
            >
              Explore Programs
            </a>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white p-3 text-[#D41468] shadow-md">
                <Heart size={22} />
              </div>
              <div>
                <p className="font-bold text-[#321D2A]">Feel Strong</p>
                <p className="text-xs text-[#947A89]">Inside & out</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white p-3 text-[#D41468] shadow-md">
                <Zap size={22} />
              </div>
              <div>
                <p className="font-bold text-[#321D2A]">Stay Active</p>
                <p className="text-xs text-[#947A89]">Every single day</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3D VISUAL */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mx-auto flex h-[470px] w-full max-w-[540px] items-center justify-center"
          style={{ perspective: "1000px" }}
        >
          <motion.div
            className="absolute h-[340px] w-[340px] rounded-full border border-[#D41468]/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="absolute h-[410px] w-[410px] rounded-full border border-dashed border-[#D41468]/20"
            animate={{ rotate: -360 }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-8 top-10 z-20 rounded-3xl bg-white p-4 shadow-xl shadow-pink-200/60"
          >
            <Dumbbell size={30} className="text-[#D41468]" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-16 left-5 z-20 rounded-2xl bg-[#D41468] p-4 text-white shadow-xl shadow-pink-400/40"
          >
            <Heart size={27} fill="currentColor" />
          </motion.div>

          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative z-10 flex h-[300px] w-[300px] items-center justify-center rounded-[42%] border border-white/80 bg-gradient-to-br from-[#FADCE8] via-[#F3A9C8] to-[#D41468] shadow-[20px_30px_60px_rgba(180,20,90,0.28)]"
          >
            <div
              className="absolute inset-5 rounded-[42%] border border-white/50"
              style={{ transform: "translateZ(25px)" }}
            />

            <div
              className="flex h-48 w-48 items-center justify-center rounded-full border border-white/50 bg-white/20 shadow-inner backdrop-blur-sm"
              style={{ transform: "translateZ(55px)" }}
            >
              <Dumbbell
                size={105}
                strokeWidth={1.3}
                className="text-white drop-shadow-[0_8px_12px_rgba(90,0,40,0.25)]"
              />
            </div>

            <div
              className="absolute bottom-9 rounded-full bg-white px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-[#D41468] shadow-lg"
              style={{ transform: "translateZ(75px)" }}
            >
              Pink Gym
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute left-12 top-16 h-7 w-7 rounded-full bg-[#D41468] shadow-lg shadow-pink-400/50"
          />

          <motion.div
            animate={{ y: [0, 14, 0], x: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-12 right-16 h-12 w-12 rounded-full bg-gradient-to-br from-white to-[#F4A4C5] shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
