"use client";
import { useEffect, useState } from "react";

// Set to true to turn every WebGL background off on all devices.
export const FORCE_STATIC_BACKGROUND = false;

/** true = use static backgrounds. null = not measured yet. */
export function useLowPower() {
  const [low, setLow] = useState<boolean | null>(null);

  useEffect(() => {
    if (FORCE_STATIC_BACKGROUND) {
      setLow(true);
      return;
    }
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = nav.hardwareConcurrency ?? 8;
    const memory = nav.deviceMemory ?? 8;
    const saveData = nav.connection?.saveData === true;
    setLow(narrow || coarse || reduce || saveData || cores <= 4 || memory <= 4);
  }, []);

  return low;
}