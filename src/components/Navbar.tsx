import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#top" },
  { label: "Performance", href: "#performance" },
  { label: "Gallery", href: "#gallery" },
  { label: "Interior", href: "#interior" },
  { label: "Technology", href: "#technology" },
  { label: "Configurator", href: "#configurator" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className="glass-strong flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500"
        style={{
          paddingBlock: scrolled ? "8px" : "12px",
          background: scrolled
            ? "rgba(5,5,5,0.75)"
            : "rgba(11,11,11,0.4)",
        }}
      >
        <a
          href="#top"
          className="font-display flex items-center gap-2 text-sm font-semibold tracking-[0.3em]"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-black text-[10px]">
            M
          </span>
          <span className="hidden sm:inline">SHADOWED</span>
        </a>

        <ul className="hidden items-center gap-7 text-[13px] text-white/70 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#c1121f] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#book"
          className="hidden rounded-full bg-[#c1121f] px-5 py-2 text-xs font-medium tracking-widest text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(193,18,31,0.6)] md:inline-block"
        >
          BOOK TEST DRIVE
        </a>

        <button
          className="lg:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute top-20 mx-4 w-[calc(100%-2rem)] max-w-6xl rounded-3xl p-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="block py-1 text-white/80"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="mt-2 inline-block rounded-full bg-[#c1121f] px-5 py-2 text-xs tracking-widest"
              >
                BOOK TEST DRIVE
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
