import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import rearImg from "@/assets/rear-m4.jpg";

export function CTA() {
  return (
    <section id="book" className="relative bg-black py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/8">
        <img
          src={rearImg}
          alt="BMW M4 rear"
          loading="lazy"
          className="h-[70svh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 flex items-center px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1 }}
            className="max-w-xl"
          >
            <div className="text-[10px] tracking-[0.4em] text-[#c1121f]">
              /// EXPERIENCE
            </div>
            <h3 className="font-display mt-4 text-4xl leading-[1] font-semibold md:text-6xl">
              Experience the ultimate driving machine.
            </h3>
            <p className="mt-5 text-sm text-white/60 md:text-base">
              Reserve a private appointment at your nearest BMW M studio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#c1121f] px-7 py-3.5 text-[13px] tracking-widest transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(193,18,31,0.6)]"
              >
                BOOK TEST DRIVE
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="glass inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[13px] tracking-widest text-white/90"
              >
                <Download size={14} />
                BROCHURE
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
