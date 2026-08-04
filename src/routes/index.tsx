import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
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
import { EngineProvider } from "@/components/engine/EngineContext";
import { BuildProvider } from "@/components/configurator/BuildContext";
import { DigitalKey } from "@/components/engine/DigitalKey";
import { ThrottleController } from "@/components/engine/ThrottleController";
import { Dashboard } from "@/components/engine/Dashboard";
import { LaunchControl } from "@/components/engine/LaunchControl";
import { VehicleReaction } from "@/components/engine/VehicleReaction";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SHADOWED — BMW M4 Competition · Power Lives in the Shadows" },
      {
        name: "description",
        content:
          "A cinematic tribute to the BMW M4 Competition G82. Unlock the digital key, awaken the S58, control the throttle and unleash launch control.",
      },
      { property: "og:title", content: "SHADOWED — BMW M4 Competition" },
      {
        property: "og:description",
        content: "Power lives in the shadows. Unlock, awaken and unleash the BMW M4 Competition.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Stage = "key" | "reveal" | "live";

function Index() {
  const [stage, setStage] = useState<Stage>("key");
  const [showScrollHint, setShowScrollHint] = useState(false);

  // lock scrolling until the journey officially begins
  useEffect(() => {
    document.body.style.overflow = stage === "live" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  // scrolling can skip straight past the key ceremony
  useEffect(() => {
    if (stage !== "key") return;
    const skip = () => setStage("reveal");
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchmove", skip, { once: true, passive: true });
    return () => {
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "live") return;
    setShowScrollHint(true);
    const t = window.setTimeout(() => setShowScrollHint(false), 6000);
    return () => clearTimeout(t);
  }, [stage]);

  return (
    <EngineProvider>
      <BuildProvider>
      <SmoothScroll>
        <div className="relative bg-black text-white">
          <AnimatePresence>
            {stage === "key" && <DigitalKey onDone={() => setStage("reveal")} />}
          </AnimatePresence>

          <AnimatePresence>
            {stage === "reveal" && <CinematicReveal onDone={() => setStage("live")} />}
          </AnimatePresence>

          {stage === "live" && (
            <>
              <ScrollProgress />
              <Navbar />
              <CustomCursor />
              <Dashboard />
              <VehicleReaction />
              <ThrottleController />
              <LaunchControl />
            </>
          )}

          <AnimatePresence>
            {showScrollHint && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed inset-x-0 bottom-28 z-[92] text-center text-[10px] tracking-[0.5em] text-white/45 md:bottom-10"
              >
                SCROLL TO EXPERIENCE
              </motion.div>
            )}
          </AnimatePresence>

          <main id="experience-shell" style={{ willChange: "transform" }}>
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
      </BuildProvider>
    </EngineProvider>
  );
}
