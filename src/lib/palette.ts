import { useSyncExternalStore } from "react";
import type { TKey } from "./i18n";

/**
 * Colour palettes for Biiftu Music Center.
 * "gold" (black/gold) is the default until Keneni and the client choose
 * another default. The choice is remembered in localStorage and applied
 * as data-palette on <html>; styles.css holds the tokens per palette.
 * The bright/dark toggle keeps working inside every palette.
 */
export type Palette = "gold" | "emerald" | "midnight" | "earth" | "steel";
export const PALETTE_KEY = "biiftu-palette";
export const DEFAULT_PALETTE: Palette = "gold";

export const PALETTES: { id: Palette; nameKey: TKey; swatches: string[]; heroImage: string }[] = [
  {
    id: "gold",
    nameKey: "palette.gold",
    swatches: ["#000000", "#D4AF37", "#FFF6E9"],
    heroImage: "/images/hero-studio.jpg",
  },
  {
    id: "emerald",
    nameKey: "palette.emerald",
    swatches: ["#060B0A", "#007342", "#B0FCCE", "#2BFFF8"],
    heroImage: "/images/hero-emerald.jpg",
  },
  {
    id: "midnight",
    nameKey: "palette.midnight",
    swatches: ["#141033", "#2631AD", "#7F24E7", "#2AFFCC"],
    heroImage: "/images/hero-midnight.jpg",
  },
  {
    id: "earth",
    nameKey: "palette.earth",
    swatches: ["#4A3028", "#967060", "#A9D8FF", "#426B8F"],
    heroImage: "/images/hero-earth.jpg",
  },
  {
    id: "steel",
    nameKey: "palette.steel",
    swatches: ["#101820", "#354B60", "#7394AC", "#B8D0DE"],
    heroImage: "/images/hero-steel.jpg",
  },
];

const isPalette = (v: string | null): v is Palette =>
  v === "gold" || v === "emerald" || v === "midnight" || v === "earth" || v === "steel";

let current: Palette = DEFAULT_PALETTE;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = window.localStorage.getItem(PALETTE_KEY);
    if (isPalette(saved)) current = saved;
  } catch {
    /* keep the gold default */
  }
}

export function setPalette(palette: Palette) {
  load();
  current = palette;
  try {
    window.localStorage.setItem(PALETTE_KEY, palette);
  } catch {
    /* ignore */
  }
  try {
    const el = document.documentElement;
    el.dataset["palette"] = palette;
    el.classList.add("palette-anim");
    window.setTimeout(() => el.classList.remove("palette-anim"), 680);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function usePalette() {
  const palette = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => {
      load();
      return current;
    },
    () => DEFAULT_PALETTE,
  );
  const heroImage = PALETTES.find((p) => p.id === palette)?.heroImage ?? "/images/hero-studio.jpg";
  return { palette, setPalette, heroImage };
}
