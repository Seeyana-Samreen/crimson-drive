import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { CinematicReveal } from "@/components/CinematicReveal";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { Performance } from "@/components/Performance";
import { Gallery } from "@/components/Gallery";
import { Interior } from "@/components/Interior";
import { Engine } from "@/components/Engine";
import { Technology } from "@/components/Technology";
import { Configurator } from "@/components/Configurator";
import { Driving } from "@/components/Driving";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Orbit360 } from "@/components/orbit/Orbit360";
import { EndingScene } from "@/components/EndingScene";
import { SoundToggle } from "@/components/SoundToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SHADOWED — BMW M4 Competition · Power Lives in the Shadows" },
      {
        name: "description",
        content:
          "A cinematic tribute to the BMW M4 Competition G82. Matte black, deep red LED, carbon craft — a private showroom experience.",
      },
      { property: "og:title", content: "SHADOWED — BMW M4 Competition" },
      {
        property: "og:description",
        content: "Power lives in the shadows. A cinematic BMW M4 Competition experience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [revealed, setRevealed] = useState(false);
  return (
    <SmoothScroll>
      <div className="relative bg-black text-white">
        <AnimatePresence>
          {!revealed && <CinematicReveal onDone={() => setRevealed(true)} />}
        </AnimatePresence>

        {revealed && (
          <>
            <ScrollProgress />
            <Navbar />
            <CustomCursor />
            <SoundToggle />
          </>
        )}

        <main>
          <Hero />
          <Orbit360 />
          <Performance />
          <Gallery />
          <Interior />
          <Engine />
          <Technology />
          <Configurator />
          <Driving />
          <CTA />
          <Footer />
          <EndingScene />
        </main>

      </div>
    </SmoothScroll>
  );
}
