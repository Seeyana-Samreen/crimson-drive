import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import drivingImg from "@/assets/driving-m4.jpg";

export function Driving() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      id="driving"
      ref={ref}
      className="relative h-[110svh] overflow-hidden bg-black"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img
          src={drivingImg}
          alt="BMW M4 driving"
          loading="lazy"
          className="h-full w-full scale-110 object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black" />
      </motion.div>

      <motion.div
        style={{ x }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-center">
          <div className="text-[10px] tracking-[0.4em] text-[#c1121f]">
            /// 07 — MOTION
          </div>
          <h2 className="font-display mt-4 text-[15vw] leading-[0.85] font-semibold tracking-tighter md:text-[10rem]">
            Born <span className="italic text-white/70">to</span> move.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm text-white/60">
            Torque vectoring. Rear-biased M xDrive. A chassis calibrated to
            reward intent — not to interrupt it.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
