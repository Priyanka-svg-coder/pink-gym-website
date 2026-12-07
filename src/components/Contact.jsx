
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Clock3,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FFF4E9] px-5 py-24 text-[#29221F] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="inline-block rounded-full border border-[#D9435B]/30 px-4 py-2 text-xs font-bold tracking-[0.2em] text-[#D9435B]">
            YOUR NEXT CHAPTER STARTS HERE
          </span>
        </motion.div>

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-6xl font-black leading-[0.95] tracking-tight md:text-8xl">
              READY TO
              <br />
              FEEL
              <br />
              <span className="text-[#D9435B]">STRONGER?</span>
            </h2>

            <p className="mt-8 max-w-lg text-sm leading-7 text-[#76645E]">
              Your fitness journey deserves a beginning.
              Come meet us, explore our space and let's
              build a stronger version of you together.
            </p>

            <motion.a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-9 inline-flex items-center gap-5 rounded-full bg-[#D9435B] px-8 py-5 text-sm font-black text-white transition-colors hover:bg-[#B92F49]"
            >
              LET'S GET STARTED
              <ArrowUpRight size={20} />
            </motion.a>
          </motion.div>

          {/* Decorative Pink Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[35px] bg-[#FADCE5] p-8"
          >
            <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full border border-[#D9435B]/20" />
            <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full border border-[#D9435B]/20" />

            <div className="relative text-center">
              <span className="text-7xl font-black italic tracking-tighter text-[#D9435B] md:text-8xl">
                YOU
              </span>
              <p className="mt-2 text-xl font-bold tracking-[0.3em] text-[#29221F]">
                GOT THIS.
              </p>
              <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#D9435B]" />
            </div>
          </motion.div>

        </div>

        {/* Contact Details */}
        <div className="mt-24 grid gap-10 border-t border-[#D9435B]/20 pt-12 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <MapPin className="mb-5 text-[#D9435B]" size={24} />
            <h3 className="mb-2 font-bold">FIND US</h3>
            <p className="text-sm leading-6 text-[#76645E]">
              Add your gym address here
            </p>
          </div>

          <div>
            <Phone className="mb-5 text-[#D9435B]" size={24} />
            <h3 className="mb-2 font-bold">CALL US</h3>
            <p className="text-sm text-[#76645E]">
              +91 XXXXX XXXXX
            </p>
          </div>

          <div>
            <Clock3 className="mb-5 text-[#D9435B]" size={24} />
            <h3 className="mb-2 font-bold">OPENING HOURS</h3>
            <p className="text-sm leading-6 text-[#76645E]">
              Monday – Saturday
              <br />
              6:00 AM – 10:00 PM
            </p>
          </div>

          <div>
            <div className="mb-5 flex h-6 w-6 items-center justify-center rounded-full bg-[#D9435B] text-xs font-bold text-white">
              @
            </div>
            <h3 className="mb-2 font-bold">FOLLOW ALONG</h3>
            <a
              href="#"
              className="text-sm text-[#76645E] transition-colors hover:text-[#D9435B]"
            >
              Follow us on Instagram
            </a>
          </div>

        </div>

        {/* Bottom Message */}
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-[#D9435B]/20 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs font-bold tracking-widest text-[#87756E]">
            STRONGER EVERY DAY. TOGETHER.
          </p>
          <p className="text-xs text-[#87756E]">
            MADE FOR THE WOMEN WHO SHOW UP.
          </p>
        </div>

      </div>
    </section>
  );
}
