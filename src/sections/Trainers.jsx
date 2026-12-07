
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const trainers = [
  {
    number: "01",
    name: "Aanya Sharma",
    role: "Strength & Performance",
    experience: "6 YEARS OF EXPERIENCE",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1100&q=90",
  },
  {
    number: "02",
    name: "Riya Malhotra",
    role: "Yoga & Mindful Movement",
    experience: "5 YEARS OF EXPERIENCE",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=90",
  },
  {
    number: "03",
    name: "Meera Khanna",
    role: "Functional Fitness",
    experience: "4 YEARS OF EXPERIENCE",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=90",
  },
];

export default function Trainers() {
  const featured = trainers[0];

  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - y) * 16,
      y: (x - 0.5) * 16,
    });

    setGlow({
      x: x * 100,
      y: y * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <section
      id="trainers"
      className="relative isolate overflow-hidden bg-[#FFF8F5] px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Background Effects */}
      

      <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-[#F6B8D0]/40 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-[#D41468]/10 blur-[120px]" />

      <div className="pointer-events-none absolute right-[15%] top-20 h-24 w-24 rounded-full border border-[#D41468]/15 shadow-[inset_0_0_25px_rgba(212,20,104,0.08),0_15px_40px_rgba(212,20,104,0.08)]" />

      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#D41468]" />

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D41468]">
              The People Behind The Progress
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="font-heading text-5xl font-extrabold leading-[1.08] tracking-tight text-[#321D2A] md:text-7xl">
              Meet Your
              <br />
              <span className="text-[#D41468]">
                Strength Circle.
              </span>
            </h2>

            <p className="max-w-sm pb-2 text-base leading-8 text-[#806D78]">
              Great transformations start with the right people.
              Meet the energy, guidance and motivation behind every
              stronger version of you.
            </p>
          </div>
        </motion.div>

        {/* Main Layout */}

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* FEATURED TRAINER */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative [perspective:1400px]"
          >
            {/* Decorative 3D Shadow */}

            <div className="absolute -bottom-5 -right-5 h-full w-full rotate-3 bg-[#D41468]/10 transition-transform duration-500 group-hover:rotate-0" />

            {/* Actual 3D Card */}

            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              className="group relative min-h-[570px] cursor-pointer overflow-hidden bg-[#E8B9CC] shadow-[0_25px_60px_rgba(75,25,48,0.18)] transition-shadow duration-500 hover:shadow-[0_35px_80px_rgba(212,20,104,0.25)] md:min-h-[680px]"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
                transition: "transform 180ms ease-out, box-shadow 400ms ease",
                willChange: "transform",
              }}
            >
              {/* Trainer Image */}

              <img
                src={featured.image}
                alt={featured.name}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  transform: "translateZ(20px)",
                }}
              />

              {/* Image Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#241522]/90 via-[#241522]/10 to-[#241522]/15" />

              {/* Dynamic Light Reflection */}

              <div
                className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.30), transparent 35%)`,
                }}
              />

              {/* Featured Badge */}

              <div
                className="absolute left-6 top-7 flex items-center gap-3 md:left-9 md:top-9"
                style={{ transform: "translateZ(65px)" }}
              >
                <span className="bg-[#D41468] px-4 py-2 text-xs font-bold text-white shadow-lg">
                  01
                </span>

                <span className="border border-white/60 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-md">
                  Featured Mentor
                </span>
              </div>

              {/* Trainer Details */}

              <div
                className="absolute bottom-8 left-7 right-7 text-white md:bottom-12 md:left-10 md:right-10"
                style={{ transform: "translateZ(75px)" }}
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-pink-200">
                  {featured.experience}
                </p>

                <h3 className="font-heading text-4xl font-extrabold md:text-5xl">
                  {featured.name}
                </h3>

                <p className="mt-3 text-sm font-medium text-white/85">
                  {featured.role}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-white/30 pt-5">
                  <p className="max-w-[230px] text-sm leading-6 text-white/80">
                    Building strength, confidence and consistency,
                    one session at a time.
                  </p>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 transition-all duration-300 hover:rotate-45 hover:bg-white hover:text-[#D41468]">
                    <ArrowUpRight size={22} />
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Number */}

            <span className="absolute -right-5 top-10 hidden font-heading text-8xl font-black text-[#D41468]/10 xl:block">
              01
            </span>
          </motion.div>

          {/* OTHER TRAINERS */}

          <div className="flex flex-col justify-center">

            <div className="mb-8 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D41468]">
                More Of Your Team
              </p>

              <span className="text-xs text-[#9B8491]">
                {trainers.length > 1
                  ? `02 — ${String(trainers.length).padStart(2, "0")}`
                  : "01 TRAINER"}
              </span>
            </div>

            {trainers.slice(1).map((trainer, index) => (
              <motion.div
                key={trainer.number}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.18 }}
                className="group border-t border-[#EAD7DF] py-8"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                  {/* 3D Image Frame */}

                  <div className="relative shrink-0 [perspective:900px]">

                    <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-3 bg-[#D41468]/15 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4 group-hover:rotate-6" />

                    <div className="relative h-[210px] w-full overflow-hidden bg-[#F5DDE7] shadow-[0_12px_30px_rgba(75,25,48,0.12)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_25px_40px_rgba(212,20,104,0.20)] sm:h-[230px] sm:w-[180px]">

                      <img
                        src={trainer.image}
                        alt={trainer.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#321D2A]/25 to-transparent opacity-60" />

                      <span className="absolute left-3 top-3 bg-white/95 px-3 py-1 text-xs font-bold text-[#D41468] shadow-md">
                        {trainer.number}
                      </span>

                    </div>
                  </div>

                  {/* Trainer Information */}

                  <div className="flex-1">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D41468]">
                      {trainer.experience}
                    </p>

                    <h3 className="font-heading text-2xl font-bold text-[#321D2A] transition-colors group-hover:text-[#D41468] md:text-3xl">
                      {trainer.name}
                    </h3>

                    <p className="mt-3 text-sm text-[#806D78]">
                      {trainer.role}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41468]">
                      Meet the mentor

                      <MoveUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Statement */}

            <div className="relative mt-4 overflow-hidden border-l-[3px] border-[#D41468] bg-[#FCEAF0] px-6 py-7 shadow-[8px_10px_25px_rgba(212,20,104,0.07)] transition-all duration-500 hover:translate-x-2 hover:shadow-[12px_15px_30px_rgba(212,20,104,0.12)]">
              <div className="pointer-events-none absolute -right-5 -top-8 h-24 w-24 rounded-full bg-[#D41468]/10 blur-2xl" />

              <p className="relative font-heading text-2xl font-bold leading-snug text-[#321D2A] md:text-3xl">
                "The right energy
                <span className="text-[#D41468]">
                  {" "}changes everything."
                </span>
              </p>
            </div>

          </div>
        </div>

        {/* Bottom Signature */}

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-[#EAD7DF] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D41468]">
            Pink Gym · Modinagar
          </p>

          <p className="text-sm text-[#9B8491]">
            Strong women. Stronger together.
          </p>
        </div>

      </div>
    </section>
  );
}
