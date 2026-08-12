import blackSapphire from "@/assets/config/paint-black-sapphire.jpg";
import alpineWhite from "@/assets/config/paint-alpine-white.jpg";
import brooklynGrey from "@/assets/config/paint-brooklyn-grey.jpg";
import portimaoBlue from "@/assets/config/paint-portimao-blue.jpg";
import isleGreen from "@/assets/config/paint-isle-green.jpg";
import torontoRed from "@/assets/config/paint-toronto-red.jpg";
import frozenGrey from "@/assets/config/paint-frozen-grey.jpg";

// per-wheel exterior renders (same camera / lighting, wheels only differ)
import blackSapphire825 from "@/assets/config/paint-black-sapphire-825m.jpg";
import alpineWhite825 from "@/assets/config/paint-alpine-white-825m.jpg";
import brooklynGrey825 from "@/assets/config/paint-brooklyn-grey-825m.jpg";
import portimaoBlue825 from "@/assets/config/paint-portimao-blue-825m.jpg";
import isleGreen825 from "@/assets/config/paint-isle-green-825m.jpg";
import torontoRed825 from "@/assets/config/paint-toronto-red-825m.jpg";
import frozenGrey825 from "@/assets/config/paint-frozen-grey-825m.jpg";

import blackSapphire763 from "@/assets/config/paint-black-sapphire-763m.jpg";
import alpineWhite763 from "@/assets/config/paint-alpine-white-763m.jpg";
import brooklynGrey763 from "@/assets/config/paint-brooklyn-grey-763m.jpg";
import portimaoBlue763 from "@/assets/config/paint-portimao-blue-763m.jpg";
import isleGreen763 from "@/assets/config/paint-isle-green-763m.jpg";
import torontoRed763 from "@/assets/config/paint-toronto-red-763m.jpg";
import frozenGrey763 from "@/assets/config/paint-frozen-grey-763m.jpg";

import wheel826 from "@/assets/config/wheel-826m.jpg";
import wheel825 from "@/assets/config/wheel-825m.jpg";
import wheel763 from "@/assets/config/wheel-763m.jpg";

import interiorBlack from "@/assets/config/interior-black.jpg";
import interiorSilverstone from "@/assets/config/interior-silverstone.jpg";
import interiorFiona from "@/assets/config/interior-fiona-red.jpg";
import interiorKyalami from "@/assets/config/interior-kyalami.jpg";

export type Paint = {
  id: string;
  name: string;
  code: string;
  /** swatch / thumbnail colour */
  hex: string;
  /** dedicated full render — same camera, same lighting, same environment */
  image: string;
  /** thumbnail (same asset here; swap for a smaller crop later) */
  thumb: string;
  price: number;
  /** ambient light tint used by the showroom lighting rig */
  glow: string;
};

export type Wheel = {
  id: string;
  name: string;
  code: string;
  image: string;
  size: string;
  price: number;
};

export type Caliper = {
  id: string;
  name: string;
  hex: string;
  price: number;
};

export type Interior = {
  id: string;
  name: string;
  code: string;
  image: string;
  hex: string;
  price: number;
};

export const PAINTS: Paint[] = [
  {
    id: "black-sapphire",
    name: "Black Sapphire Metallic",
    code: "475",
    hex: "#0b0d10",
    image: blackSapphire,
    thumb: blackSapphire,
    price: 0,
    glow: "rgba(120,130,150,0.35)",
  },
  {
    id: "alpine-white",
    name: "Alpine White",
    code: "300",
    hex: "#eceef0",
    image: alpineWhite,
    thumb: alpineWhite,
    price: 0,
    glow: "rgba(230,235,245,0.4)",
  },
  {
    id: "brooklyn-grey",
    name: "Brooklyn Grey Metallic",
    code: "C4A",
    hex: "#6d7175",
    image: brooklynGrey,
    thumb: brooklynGrey,
    price: 1150,
    glow: "rgba(150,160,170,0.35)",
  },
  {
    id: "portimao-blue",
    name: "Portimao Blue Metallic",
    code: "C31",
    hex: "#0e4bb5",
    image: portimaoBlue,
    thumb: portimaoBlue,
    price: 1150,
    glow: "rgba(40,90,220,0.42)",
  },
  {
    id: "isle-green",
    name: "Isle of Man Green Metallic",
    code: "C4E",
    hex: "#0d5138",
    image: isleGreen,
    thumb: isleGreen,
    price: 2400,
    glow: "rgba(20,150,110,0.4)",
  },
  {
    id: "toronto-red",
    name: "Toronto Red Metallic",
    code: "A75",
    hex: "#8f1418",
    image: torontoRed,
    thumb: torontoRed,
    price: 1150,
    glow: "rgba(200,40,50,0.42)",
  },
  {
    id: "frozen-grey",
    name: "Frozen Pure Grey Metallic",
    code: "C57",
    hex: "#9ba0a4",
    image: frozenGrey,
    thumb: frozenGrey,
    price: 3900,
    glow: "rgba(180,190,200,0.38)",
  },
];

export const WHEELS: Wheel[] = [
  {
    id: "826m",
    name: "826 M Forged Jet Black",
    code: "826M",
    image: wheel826,
    size: '19" / 20" staggered',
    price: 0,
  },
  {
    id: "825m",
    name: "825 M Bi-Colour Polished",
    code: "825M",
    image: wheel825,
    size: '19" / 20" staggered',
    price: 1400,
  },
  {
    id: "763m",
    name: "763 M V-Spoke Bronze",
    code: "763M",
    image: wheel763,
    size: '19" / 20" staggered',
    price: 2200,
  },
];

export const CALIPERS: Caliper[] = [
  { id: "blue", name: "Blue", hex: "#1d4ed8", price: 0 },
  { id: "red", name: "Red", hex: "#c1121f", price: 0 },
  { id: "black", name: "Black", hex: "#141414", price: 0 },
  { id: "gold", name: "Gold", hex: "#c0a060", price: 850 },
  { id: "silver", name: "Silver", hex: "#c9ced4", price: 450 },
];

export const INTERIORS: Interior[] = [
  {
    id: "black",
    name: "Black Merino Leather",
    code: "ZBEW",
    image: interiorBlack,
    hex: "#131313",
    price: 0,
  },
  {
    id: "silverstone",
    name: "Silverstone Merino Leather",
    code: "ZBSW",
    image: interiorSilverstone,
    hex: "#b9bec3",
    price: 1600,
  },
  {
    id: "fiona-red",
    name: "Fiona Red / Black Merino",
    code: "ZBFR",
    image: interiorFiona,
    hex: "#8c1f26",
    price: 1900,
  },
  {
    id: "kyalami",
    name: "Kyalami Orange Merino",
    code: "ZBKO",
    image: interiorKyalami,
    hex: "#c4650f",
    price: 1900,
  },
];

export const BASE_PRICE = 92900;

export const SPECS = {
  model: "BMW M4 Competition (G82)",
  power: "503 HP",
  torque: "650 Nm",
  sprint: "3.5 s",
  topSpeed: "290 km/h",
};

export type Build = {
  paint: Paint;
  wheel: Wheel;
  caliper: Caliper;
  interior: Interior;
};

export const DEFAULT_BUILD: Build = {
  paint: PAINTS[0],
  wheel: WHEELS[0],
  caliper: CALIPERS[1],
  interior: INTERIORS[0],
};

export function buildPrice(b: Build) {
  return BASE_PRICE + b.paint.price + b.wheel.price + b.caliper.price + b.interior.price;
}

export function formatPrice(v: number) {
  return "€ " + v.toLocaleString("de-DE");
}

export function buildCode(b: Build) {
  return `M4C-${b.paint.code}-${b.wheel.code}-${b.caliper.id.slice(0, 2).toUpperCase()}-${b.interior.code}`;
}

/**
 * Dedicated exterior renders per paint × wheel.
 * Falls back to the paint's default (826 M jet black) render.
 */
const PAINT_WHEEL_RENDERS: Record<string, Record<string, string>> = {
  "black-sapphire": { "825m": blackSapphire825, "763m": blackSapphire763 },
  "alpine-white": { "825m": alpineWhite825, "763m": alpineWhite763 },
  "brooklyn-grey": { "825m": brooklynGrey825, "763m": brooklynGrey763 },
  "portimao-blue": { "825m": portimaoBlue825, "763m": portimaoBlue763 },
  "isle-green": { "825m": isleGreen825, "763m": isleGreen763 },
  "toronto-red": { "825m": torontoRed825, "763m": torontoRed763 },
  "frozen-grey": { "825m": frozenGrey825, "763m": frozenGrey763 },
};

/** The exterior render that matches the full configuration (paint + wheels). */
export function carImage(b: Build) {
  return PAINT_WHEEL_RENDERS[b.paint.id]?.[b.wheel.id] ?? b.paint.image;
}
