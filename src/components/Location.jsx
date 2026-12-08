import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { site } from "../siteConfig";

function InfoRow({ icon: Icon, title, children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--card)] text-[#EC4899] shadow-sm">
        <Icon size={19} />
      </span>
      <div>
        <p className="text-sm font-bold text-[var(--heading)]">{title}</p>
        <div className="mt-0.5 text-sm leading-6 text-[var(--body)]">{children}</div>
      </div>
    </div>
  );
}

function Location() {
  return (
    <section id="location" className="bg-[var(--page-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="FIND US"
          icon={MapPin}
          title="Your Fitness Journey"
          accent="Starts Here."
          description="Finding your fitness space should be easy. Come visit us and take the first step towards a stronger you."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] shadow-[0_15px_45px_rgba(236,72,153,0.10)] lg:grid-cols-[0.8fr_1.4fr]"
        >
          {/* Info */}
          <div className="flex flex-col gap-5 bg-[var(--tint)] p-6 sm:p-8">
            <h3 className="font-script text-2xl font-bold text-[var(--heading)]">Visit Our Studio</h3>

            <InfoRow icon={MapPin} title="Address">
              {site.address}
            </InfoRow>

            <InfoRow icon={Clock} title="Opening Hours">
              {site.hours.map((h) => (
                <p key={h.days}>
                  {h.days}: <span className="font-semibold text-[var(--heading)]">{h.time}</span>
                </p>
              ))}
            </InfoRow>

            <InfoRow icon={Phone} title="Call Us">
              <a href={site.phoneLink} className="hover:text-[#EC4899]">
                {site.phoneDisplay}
              </a>
            </InfoRow>

            <a
              href={site.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#EC4899] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#DB2777]"
            >
              <Navigation size={17} /> Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="h-[300px] sm:h-[380px] lg:h-auto lg:min-h-[440px]">
            <iframe
              title="Pink Gym location on Google Maps"
              src={site.mapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Location;
