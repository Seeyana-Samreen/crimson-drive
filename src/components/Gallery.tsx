import { motion } from "framer-motion";
import { useState } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-m4.jpg";
import rearImg from "@/assets/rear-m4.jpg";
import wheelImg from "@/assets/wheel-m4.jpg";
import carbonImg from "@/assets/carbon-m4.jpg";
import eyesImg from "@/assets/eyes-m4.jpg";

const shots = [
  { src: heroImg, caption: "Front · Three-quarter" },
  { src: wheelImg, caption: "Forged Wheel · Red Caliper" },
  { src: rearImg, caption: "Rear · Quad Exhaust" },
  { src: carbonImg, caption: "Carbon · Roof & Mirror" },
  { src: eyesImg, caption: "Signature · LED Headlights" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const next = () => setActive((i) => (i === null ? 0 : (i + 1) % shots.length));
  const prev = () =>
    setActive((i) => (i === null ? 0 : (i - 1 + shots.length) % shots.length));

  return (
    <section
      id="gallery"
      className="relative bg-[#050505] py-32 md:py-44"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1 }}
          className="mb-16 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="text-[10px] tracking-[0.4em] text-[#c1121f]">
              /// 02 — SCULPTED
            </div>
            <h2 className="font-display mt-4 text-[10vw] leading-[0.9] font-semibold tracking-tighter md:text-[6rem]">
              A study
              <br />
              <span className="text-white/50">in shadow.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/50">
            An editorial portrait of surfaces, light and reflection —
            captured inside a private architectural showroom.
          </p>
        </motion.div>

        {/* Editorial magazine layout */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <GalleryItem
            i={0}
            onOpen={setActive}
            className="col-span-12 row-span-2 aspect-[16/10] md:col-span-8"
            src={shots[0].src}
            caption={shots[0].caption}
          />
          <GalleryItem
            i={1}
            onOpen={setActive}
            className="col-span-6 aspect-[4/5] md:col-span-4"
            src={shots[1].src}
            caption={shots[1].caption}
          />
          <GalleryItem
            i={2}
            onOpen={setActive}
            className="col-span-6 aspect-[4/5] md:col-span-4"
            src={shots[4].src}
            caption={shots[4].caption}
          />
          <GalleryItem
            i={3}
            onOpen={setActive}
            className="col-span-12 aspect-[16/9] md:col-span-7"
            src={shots[2].src}
            caption={shots[2].caption}
          />
          <GalleryItem
            i={4}
            onOpen={setActive}
            className="col-span-12 aspect-[3/2] md:col-span-5"
            src={shots[3].src}
            caption={shots[3].caption}
          />
        </div>
      </div>

      {/* Fullscreen viewer */}
      {active !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setActive(null)}
            className="absolute right-6 top-6 text-white/70 hover:text-white"
          >
            <X size={28} />
          </button>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-6 text-white/60 hover:text-white"
          >
            <ArrowLeft size={28} />
          </button>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-6 top-1/2 text-white/60 hover:text-white"
          >
            <ArrowRight size={28} />
          </button>
          <motion.img
            key={active}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            src={shots[active].src}
            alt={shots[active].caption}
            className="max-h-[90vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.35em] text-white/60">
            {shots[active].caption}
          </div>
        </motion.div>
      )}
    </section>
  );
}

function GalleryItem({
  i,
  src,
  caption,
  className,
  onOpen,
}: {
  i: number;
  src: string;
  caption: string;
  className: string;
  onOpen: (i: number) => void;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[#0b0b0b] ${className}`}
      onClick={() => onOpen(i)}
    >
      <img
        src={src}
        alt={caption}
        loading="lazy"
        className="h-full w-full object-cover transition-all duration-[1400ms] ease-out will-change-transform group-hover:scale-[1.04] group-hover:brightness-110"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
      <figcaption className="absolute bottom-4 left-5 translate-y-2 text-[11px] tracking-[0.3em] text-white/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        {caption}
      </figcaption>
    </motion.figure>
  );
}
