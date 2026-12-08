import { Heart, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { site, whatsappLink } from "../siteConfig";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Membership", href: "#membership" },
  { name: "Gallery", href: "#gallery" },
  { name: "BMI Calculator", href: "#bmi" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--footer)] text-[var(--heading)]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-[var(--tint)] blur-[100px]" />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-8 pt-14 sm:px-8">
        <div className="grid gap-10 text-center md:grid-cols-[1.3fr_1fr_1fr] md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#home" aria-label="Pink Gym home" className="pt-3">
              <Logo className="text-[36px]" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-[var(--body)]">
              A women-only space where strength meets confidence. Move with
              purpose and become your strongest self.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[#EC4899] transition-colors hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[#EC4899] transition-colors hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-[var(--eyebrow)]">EXPLORE</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-[var(--body)] transition-colors hover:text-[#EC4899]">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-[var(--eyebrow)]">VISIT US</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--body)]">
              <li className="flex items-start justify-center gap-2 md:justify-start">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#EC4899]" />
                <a href={site.directionsUrl} target="_blank" rel="noreferrer" className="hover:text-[#EC4899]">
                  {site.address}
                </a>
              </li>
              <li className="flex items-center justify-center gap-2 md:justify-start">
                <Phone size={16} className="shrink-0 text-[#EC4899]" />
                <a href={site.phoneLink} className="hover:text-[#EC4899]">{site.phoneDisplay}</a>
              </li>
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: <span className="font-semibold text-[var(--heading)]">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row">
          <p>© {new Date().getFullYear()} Pink Gym, Modinagar. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="fill-[#EC4899] text-[#EC4899]" /> for strong women
          </p>
        </div>
      </div>
    </footer>
  );
}
