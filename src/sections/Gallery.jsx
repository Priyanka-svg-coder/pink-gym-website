import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const galleryImages = [
  {
    category: "Strength",
    title: "Power in every rep",
    image: "/pink-gym-hero-2.jpg",
    size: "col-span-2 row-span-2 md:col-span-7",
  },
  {
    category: "Training",
    title: "Show up for you",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&q=80",
    size: "md:col-span-5",
  },
  {
    category: "Lifestyle",
    title: "Strong looks good",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80",
    size: "md:col-span-5",
  },
  {
    category: "Our space",
    title: "Made for women",
    image: "/pink-gym-hero.jpg",
    size: "col-span-2 md:col-span-12",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[var(--page-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="A GLIMPSE INSIDE"
          icon={Camera}
          title="More Than"
          accent="a Workout."
          description="Every rep tells a story and every milestone builds confidence. Take a look inside Pink Gym."
        />

        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:auto-rows-[240px] md:grid-cols-12">
          {galleryImages.map((item, index) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${item.size}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F9A8D4] sm:text-xs">
                  {item.category}
                </p>
                <h3 className="font-script mt-1 text-lg font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
