
import { motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Membership", href: "#membership" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#403139] px-5 pb-8 pt-16 text-[#FFF4E9] md:px-12 lg:px-20">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-14 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <motion.a
              href="#home"
              whileHover={{ scale: 1.03 }}
              className="inline-block text-4xl font-black tracking-tighter text-[#F29BAD]"
            >
              PINK<span className="text-[#FFF4E9]">GYM</span>
            </motion.a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#E3CFD4]">
              A space where strength meets confidence.
              Move with purpose, grow with confidence
              and become your strongest self.
            </p>

            <a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#F29BAD] px-6 py-3 text-xs font-black text-[#403139] transition-all hover:bg-[#FFF0D9]"
            >
              JOIN OUR COMMUNITY
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-xs font-black tracking-[0.2em] text-[#F29BAD]">
              EXPLORE
            </h3>

            <ul className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#E3CFD4] transition-all hover:pl-2 hover:text-[#F29BAD]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-7 text-xs font-black tracking-[0.2em] text-[#F29BAD]">
              STAY CONNECTED
            </h3>

            <p className="mb-6 text-sm leading-7 text-[#E3CFD4]">
              Follow our journey and get inspired
              to show up for yourself every day.
            </p>

            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F29BAD]/50 text-sm font-black text-[#F29BAD] transition-all hover:bg-[#F29BAD] hover:text-[#403139]"
              >
                IG
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F29BAD]/50 text-sm font-black text-[#F29BAD] transition-all hover:bg-[#F29BAD] hover:text-[#403139]"
              >
                f
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-5 pt-7 text-xs text-[#D4BBC4] sm:flex-row sm:items-center">

          <p>
            © {new Date().getFullYear()} Pink Gym. ALL RIGHTS RESERVED.
          </p>

          <p className="flex items-center gap-1">
            MADE WITH
            <Heart
              size={13}
              className="fill-[#F29BAD] text-[#F29BAD]"
            />
            FOR STRONG WOMEN.
          </p>

        </div>

      </div>
    </footer>
  );
}
