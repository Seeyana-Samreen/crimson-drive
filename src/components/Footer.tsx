import { Instagram, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react";

const cols = [
  {
    title: "Navigation",
    links: ["Home", "Performance", "Gallery", "Interior", "Technology"],
  },
  {
    title: "Vehicle",
    links: ["M4 Competition", "Configurator", "Specifications", "Warranty"],
  },
  {
    title: "Support",
    links: ["Test Drive", "Contact", "Dealers", "FAQ"],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/5 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.5fr_repeat(3,1fr)_1.2fr]">
          <div>
            <div className="font-display flex items-center gap-3 text-lg font-semibold tracking-[0.3em]">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-xs">M</span>
              SHADOWED
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
              Power lives in the shadows. A cinematic tribute to the BMW M4
              Competition.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Youtube, Twitter].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="glass grid h-9 w-9 place-items-center rounded-full text-white/70 transition-colors hover:text-white"
                >
                  <I size={14} />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-[10px] tracking-[0.3em] text-white/40">
                {c.title.toUpperCase()}
              </div>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <div className="text-[10px] tracking-[0.3em] text-white/40">CONTACT</div>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone size={13} className="text-[#c1121f]" /> +1 (555) 000-M4
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-[#c1121f]" /> studio@shadowed-m4.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={13} className="text-[#c1121f]" /> Private Studio
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-[11px] text-white/40 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} SHADOWED · M4 CREATIVE CONCEPT</div>
          <div className="max-w-xl italic md:text-right">
            This project is a creative portfolio concept inspired by the BMW M4
            Competition and is not an official BMW website.
          </div>
        </div>
      </div>
    </footer>
  );
}
