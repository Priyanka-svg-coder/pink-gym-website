
import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, ArrowUpRight } from "lucide-react";

const address =
  "Pillar 1170, 1st Floor, Opp. Bhagwan Ganj Mandi, Modinagar, UP 201204";

const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  "Pink Gym, Pillar 1170, 1st Floor, Opp. Bhagwan Ganj Mandi, Modinagar, Uttar Pradesh 201204"
)}&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  "Pink Gym, Pillar 1170, 1st Floor, Opp. Bhagwan Ganj Mandi, Modinagar, Uttar Pradesh 201204"
)}`;

function Location() {
  return (
    <section
      id="location"
      className="bg-[#FFF3EA] px-5 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#EC668F]">
            FIND YOUR WAY HERE
          </p>

          <h2 className="text-4xl font-extrabold leading-tight text-[#56334A] md:text-6xl">
            Your fitness journey
            <br />
            <span className="text-[#EC668F]">starts here.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#856B78]">
            Finding your fitness space should be easy.
            Come visit us and take the first step towards a stronger you.
          </p>
        </motion.div>

        <div className="grid overflow-hidden rounded-[30px] bg-white shadow-[0_20px_60px_rgba(86,51,74,0.10)] lg:grid-cols-[0.85fr_1.5fr]">

          {/* Location Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between bg-[#F9DCE4] p-8 md:p-10"
          >
            <div>
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#EC668F]">
                <MapPin size={27} />
              </div>

              <h3 className="mb-4 text-2xl font-extrabold text-[#56334A]">
                Visit Our Studio
              </h3>

              <p className="text-base leading-8 text-[#745565]">
                {address}
              </p>

              <div className="my-8 h-px bg-[#56334A]/15" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#EC668F]">
                  <Clock size={21} />
                </div>

                <div>
                  <p className="font-bold text-[#56334A]">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#856B78]">
                    Contact us for current gym timings.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-10 flex items-center justify-between rounded-full bg-[#EC668F] px-6 py-4 font-bold text-white transition hover:bg-[#D94F7B]"
            >
              Get Directions
              <Navigation size={19} />
            </a>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[350px] bg-[#F8E8E8] p-3 md:min-h-[480px] md:p-5"
          >
            <iframe
              title="Pink Gym Location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[22px] md:min-h-[440px]"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Location;
