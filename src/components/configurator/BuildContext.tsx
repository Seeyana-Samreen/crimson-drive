import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Build,
  CALIPERS,
  DEFAULT_BUILD,
  INTERIORS,
  PAINTS,
  WHEELS,
  buildCode,
  buildPrice,
} from "./config";

const STORAGE_KEY = "bmw-m4-build";

function restore(): Build | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const ids = JSON.parse(raw) as Record<keyof Build, string>;
    return {
      paint: PAINTS.find((p) => p.id === ids.paint) ?? DEFAULT_BUILD.paint,
      wheel: WHEELS.find((w) => w.id === ids.wheel) ?? DEFAULT_BUILD.wheel,
      caliper: CALIPERS.find((c) => c.id === ids.caliper) ?? DEFAULT_BUILD.caliper,
      interior:
        INTERIORS.find((i) => i.id === ids.interior) ?? DEFAULT_BUILD.interior,
    };
  } catch {
    return null;
  }
}

type BuildContextValue = {
  /** the single source of truth for the configured vehicle */
  build: Build;
  /** update one option — the only way configuration ever changes */
  setOption: <K extends keyof Build>(key: K, value: Build[K]) => void;
  reset: () => void;
  /** increments on every change — drives cinematic camera breathing */
  revision: number;
  price: number;
  code: string;
  customised: boolean;
};

const BuildContext = createContext<BuildContextValue | null>(null);

export function BuildProvider({ children }: { children: React.ReactNode }) {
  const [build, setBuild] = useState<Build>(DEFAULT_BUILD);
  const [revision, setRevision] = useState(0);

  // hydrate after mount so SSR and the first client render match
  useEffect(() => {
    const saved = restore();
    if (saved) setBuild(saved);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          paint: build.paint.id,
          wheel: build.wheel.id,
          caliper: build.caliper.id,
          interior: build.interior.id,
        }),
      );
    } catch {
      /* storage unavailable — configuration stays in memory */
    }
  }, [build]);

  const setOption = useCallback(
    <K extends keyof Build>(key: K, value: Build[K]) => {
      setBuild((b) => (b[key] === value ? b : { ...b, [key]: value }));
      setRevision((r) => r + 1);
    },
    [],
  );

  const reset = useCallback(() => {
    setBuild(DEFAULT_BUILD);
    setRevision((r) => r + 1);
  }, []);

  const value = useMemo<BuildContextValue>(() => {
    const customised = (Object.keys(DEFAULT_BUILD) as (keyof Build)[]).some(
      (k) => build[k].id !== DEFAULT_BUILD[k].id,
    );
    return {
      build,
      setOption,
      reset,
      revision,
      price: buildPrice(build),
      code: buildCode(build),
      customised,
    };
  }, [build, revision, setOption, reset]);

  return <BuildContext.Provider value={value}>{children}</BuildContext.Provider>;
}

export function useBuild() {
  const ctx = useContext(BuildContext);
  if (!ctx) throw new Error("useBuild must be used within a BuildProvider");
  return ctx;
}
