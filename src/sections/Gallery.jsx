
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const galleryImages = [
  {
    id: "01",
    category: "STRENGTH",
    title: "POWER IN EVERY REP",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
    size: "md:col-span-7 md:row-span-2",
  },
  {
    id: "02",
    category: "TRAINING",
    title: "SHOW UP FOR YOU",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
    size: "md:col-span-5",
  },
  {
    id: "03",
    category: "LIFESTYLE",
    title: "STRONG LOOKS GOOD",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
    size: "md:col-span-5",
  },
  {
    id: "04",
    category: "MOVEMENT",
    title: "FIND YOUR POWER",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000",
    size: "md:col-span-12",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="overflow-hidden bg-[#FFF4E9] px-5 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-5 inline-block rounded-full border border-[#D9435B]/30 px-4 py-2 text-xs font-bold tracking-[0.2em] text-[#D9435B]">
              A GLIMPSE INSIDE HERFIT
            </span>

            <h2 className="text-5xl font-black leading-[1.05] tracking-tight text-[#29221F] md:text-7xl">
              MORE THAN
              <br />
              A <span className="text-[#D9435B]">WORKOUT.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#76645E]">
            Every rep tells a story. Every milestone
            builds confidence. Take a look at the
            energy that makes us HERFIT.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid auto-rows-[260px] grid-cols-1 gap-4 md:auto-rows-[280px] md:grid-cols-12">

          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
              }}
              className={`group relative overflow-hidden rounded-[24px] ${item.size}`}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#21171B]/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Image Number */}
              <span className="absolute left-6 top-6 rounded-full border border-white/50 bg-black/10 px-4 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-sm">
                {item.id}
              </span>

              {/* Image Details */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-[#FADCE5]">
                    {item.category}
                  </p>

                  <h3 className="text-xl font-black tracking-wide text-white md:text-2xl">
                    {item.title}
                  </h3>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FADCE5] text-[#D9435B] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#D9435B] group-hover:text-white">
                  <ArrowUpRight size={21} />
                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-center gap-3 text-center"
        >
          <span className="text-xs font-bold tracking-[0.3em] text-[#D9435B]">
            STRONGER TOGETHER
          </span>

          <p className="text-sm text-[#76645E]">
            Your space. Your people. Your transformation.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
