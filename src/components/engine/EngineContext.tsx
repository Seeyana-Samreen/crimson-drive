import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { engineAudio, type EngineMode } from "@/lib/engineAudio";

export const IDLE_RPM = 800;
export const MAX_RPM = 7000;

export const MODE_META: Record<
  EngineMode,
  { label: string; response: number; ambient: string; intensity: number }
> = {
  comfort: { label: "COMFORT", response: 1.6, ambient: "rgba(180,205,255,0.55)", intensity: 0.5 },
  sport: { label: "SPORT", response: 2.6, ambient: "rgba(255,170,120,0.55)", intensity: 0.8 },
  sportplus: { label: "SPORT+", response: 4.2, ambient: "rgba(193,18,31,0.75)", intensity: 1.2 },
};

type LaunchPhase = "idle" | "armed" | "launching" | "done";

type EngineState = {
  running: boolean;
  soundOn: boolean;
  rpm: number;
  throttle: number;
  mode: EngineMode;
  launch: LaunchPhase;
  /** 0..1 how hard the car is being pushed — drives visuals across the site */
  intensity: number;
  startEngine: () => void;
  stopEngine: () => void;
  toggleSound: () => void;
  setThrottle: (v: number) => void;
  setMode: (m: EngineMode) => void;
  beginLaunch: () => void;
  endLaunch: () => void;
};

const Ctx = createContext<EngineState | null>(null);

export function useEngine() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEngine must be used inside <EngineProvider>");
  return ctx;
}

export function EngineProvider({ children }: { children: ReactNode }) {
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [mode, setModeState] = useState<EngineMode>("sport");
  const [rpm, setRpm] = useState(0);
  const [launch, setLaunch] = useState<LaunchPhase>("idle");

  const throttleRef = useRef(0);
  const rpmRef = useRef(0);
  const runningRef = useRef(false);
  const launchRef = useRef<LaunchPhase>("idle");
  const modeRef = useRef<EngineMode>("sport");
  const highSince = useRef<number | null>(null);
  const [throttle, setThrottleState] = useState(0);

  const setThrottle = useCallback((v: number) => {
    const c = Math.min(1, Math.max(0, v));
    throttleRef.current = c;
    setThrottleState(c);
  }, []);

  const setMode = useCallback((m: EngineMode) => {
    modeRef.current = m;
    setModeState(m);
    engineAudio.setMode(m);
  }, []);

  const startEngine = useCallback(() => {
    runningRef.current = true;
    setRunning(true);
    void engineAudio.startEngine(modeRef.current);
    engineAudio.setMuted(true);
  }, []);

  const stopEngine = useCallback(() => {
    runningRef.current = false;
    setRunning(false);
    setThrottle(0);
    engineAudio.stopEngine();
    setLaunch("idle");
    launchRef.current = "idle";
  }, [setThrottle]);

  const toggleSound = useCallback(() => {
    setSoundOn((s) => {
      engineAudio.setMuted(s);
      if (!s) engineAudio.resume();
      return !s;
    });
  }, []);

  const beginLaunch = useCallback(() => {
    launchRef.current = "launching";
    setLaunch("launching");
  }, []);
  const endLaunch = useCallback(() => {
    launchRef.current = "done";
    setLaunch("done");
    setThrottle(0);
  }, [setThrottle]);

  // physics loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let lastPop = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = !runningRef.current
        ? 0
        : launchRef.current === "armed"
          ? 5000 + Math.sin(now / 90) * 120 + Math.random() * 60
          : IDLE_RPM + throttleRef.current * (MAX_RPM - IDLE_RPM);

      const resp = MODE_META[modeRef.current].response;
      const rate = target > rpmRef.current ? resp : resp * 0.85;
      const prev = rpmRef.current;
      rpmRef.current += (target - rpmRef.current) * Math.min(1, dt * rate);
      if (runningRef.current && launchRef.current !== "armed")
        rpmRef.current += Math.sin(now / 55) * (2 + throttleRef.current * 6);

      // overrun pops on lift-off
      if (prev - rpmRef.current > 22 && prev > 3800 && now - lastPop > 400) {
        lastPop = now;
        engineAudio.pop();
      }

      // launch control arming: >6500rpm for ~3s
      if (runningRef.current && rpmRef.current > 6500 && launchRef.current === "idle") {
        if (highSince.current === null) highSince.current = now;
        else if (now - highSince.current > 3000) {
          launchRef.current = "armed";
          setLaunch("armed");
        }
      } else if (rpmRef.current <= 6400) {
        highSince.current = null;
      }

      engineAudio.update(rpmRef.current);
      setRpm(rpmRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // pause audio when tab hidden
  useEffect(() => {
    const onVis = () =>
      document.hidden ? engineAudio.suspend() : runningRef.current && engineAudio.resume();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => () => engineAudio.dispose(), []);

  const intensity = running
    ? Math.min(1, (rpm - IDLE_RPM) / (MAX_RPM - IDLE_RPM)) * MODE_META[mode].intensity
    : 0;

  const value = useMemo<EngineState>(
    () => ({
      running,
      soundOn,
      rpm,
      throttle,
      mode,
      launch,
      intensity,
      startEngine,
      stopEngine,
      toggleSound,
      setThrottle,
      setMode,
      beginLaunch,
      endLaunch,
    }),
    [
      running,
      soundOn,
      rpm,
      throttle,
      mode,
      launch,
      intensity,
      startEngine,
      stopEngine,
      toggleSound,
      setThrottle,
      setMode,
      beginLaunch,
      endLaunch,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
