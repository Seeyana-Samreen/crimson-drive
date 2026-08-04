import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Build, DEFAULT_BUILD, buildCode, buildPrice } from "./config";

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
