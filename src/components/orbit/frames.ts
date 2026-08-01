import f000 from "@/assets/orbit/m4-000.jpg";
import f045 from "@/assets/orbit/m4-045.jpg";
import f090 from "@/assets/orbit/m4-090.jpg";
import f135 from "@/assets/orbit/m4-135.jpg";
import f180 from "@/assets/orbit/m4-180.jpg";
import f225 from "@/assets/orbit/m4-225.jpg";
import f270 from "@/assets/orbit/m4-270.jpg";
import f315 from "@/assets/orbit/m4-315.jpg";

export type Hotspot = {
  id: string;
  x: number;
  y: number;
  title: string;
  desc: string;
};

export type OrbitFrame = {
  src: string;
  angle: number;
  eyebrow: string;
  title: string;
  body: string;
  hotspots: Hotspot[];
};

export const frames: OrbitFrame[] = [
  {
    src: f000,
    angle: 0,
    eyebrow: "000° — THE FACE",
    title: "It looks back.",
    body: "Adaptive LED headlights burn a deep red signature into the dark. The vertical kidney grille is not a styling choice — it is an air demand.",
    hotspots: [
      { id: "led", x: 34, y: 56, title: "Adaptive LED Headlights", desc: "Matrix high beam with laser-cut red signature — the identity of the car." },
      { id: "grille", x: 50, y: 66, title: "Kidney Grille", desc: "Vertical architecture feeding 503 horsepower with cooling air." },
      { id: "splitter", x: 50, y: 78, title: "Front Splitter", desc: "Carbon lip that pins the nose at speed and channels flow to the brakes." },
    ],
  },
  {
    src: f045,
    angle: 45,
    eyebrow: "045° — STANCE",
    title: "Weight, planted.",
    body: "Wide track, short overhangs, a shoulder line that carries tension from the arch to the door. Presence before movement.",
    hotspots: [
      { id: "mirror", x: 52, y: 42, title: "Carbon Mirrors", desc: "Aerodynamic carbon caps — lighter, and quieter through the air." },
      { id: "wheel", x: 41, y: 72, title: "Forged M Wheels", desc: "Star-spoke forged alloys, 19 front / 20 rear, staggered for traction." },
      { id: "caliper", x: 41, y: 68, title: "Red M Calipers", desc: "Six-piston fixed calipers with optional carbon-ceramic discs." },
    ],
  },
  {
    src: f090,
    angle: 90,
    eyebrow: "090° — PROFILE",
    title: "The perfect line.",
    body: "In profile the M4 reads as a single gesture: cabin set back, mass over the rear axle, everything pushed toward the drive.",
    hotspots: [
      { id: "roof", x: 50, y: 33, title: "Carbon Roof", desc: "Exposed weave CFRP — mass removed exactly where it hurts most." },
      { id: "badge", x: 31, y: 52, title: "M Badge", desc: "Three colours, fifty years of motorsport engineering." },
      { id: "sill", x: 50, y: 70, title: "Carbon Side Sills", desc: "Aerodynamic skirts that manage airflow along the flanks." },
    ],
  },
  {
    src: f135,
    angle: 135,
    eyebrow: "135° — HAUNCH",
    title: "Muscle, not decoration.",
    body: "The rear quarter swells over the driven axle. Every surface here exists to cover mechanical intent.",
    hotspots: [
      { id: "arch", x: 46, y: 62, title: "Rear Haunches", desc: "Widened arches housing 285-section rear rubber." },
      { id: "duct", x: 27, y: 55, title: "Air Breather", desc: "Wheel-arch vent releasing pressure from the front wheel well." },
      { id: "spoiler", x: 72, y: 47, title: "Ducktail Spoiler", desc: "Integrated lip that stabilises the rear at autobahn velocity." },
    ],
  },
  {
    src: f180,
    angle: 180,
    eyebrow: "180° — DEPARTURE",
    title: "The view most see.",
    body: "Quad exhaust, carbon diffuser, taillights drawn as thin red incisions. The last thing in the mirror.",
    hotspots: [
      { id: "exhaust", x: 42, y: 76, title: "Quad Exhaust", desc: "Twin-pair tips with electronically controlled flaps." },
      { id: "diffuser", x: 50, y: 72, title: "Rear Diffuser", desc: "Carbon strakes accelerating underbody air for downforce." },
      { id: "tail", x: 68, y: 48, title: "LED Taillights", desc: "Three-dimensional light bars, deep red, unmistakable at night." },
    ],
  },
  {
    src: f225,
    angle: 225,
    eyebrow: "225° — CRAFT",
    title: "Built by hand.",
    body: "Panel gaps measured in tenths. Matte paint that absorbs light instead of reflecting it. Restraint as luxury.",
    hotspots: [
      { id: "paint", x: 40, y: 45, title: "Frozen Black Metallic", desc: "Hand-finished matte paint — light lands and stays." },
      { id: "glass", x: 55, y: 33, title: "Acoustic Glazing", desc: "Laminated glass isolating the cabin from everything but the S58." },
      { id: "wheelr", x: 45, y: 70, title: "Forged Rear Wheels", desc: "20-inch forged rears carrying the torque to the road." },
    ],
  },
  {
    src: f270,
    angle: 270,
    eyebrow: "270° — GEOMETRY",
    title: "Balance, engineered.",
    body: "Near 50:50 distribution, a stiffened shell, and suspension geometry validated on the Nordschleife.",
    hotspots: [
      { id: "brake", x: 74, y: 66, title: "M Compound Brakes", desc: "Fade-resistant stopping power, lap after lap." },
      { id: "door", x: 47, y: 52, title: "Frameless Doors", desc: "Coupé purity — no frame, no compromise in the silhouette." },
      { id: "arch2", x: 25, y: 58, title: "Rear Track", desc: "Widened rear track for rotation you can trust." },
    ],
  },
  {
    src: f315,
    angle: 315,
    eyebrow: "315° — RETURN",
    title: "Back to the eyes.",
    body: "The orbit closes where it began — with the red signature glowing in the fog. Power lives in the shadows.",
    hotspots: [
      { id: "led2", x: 42, y: 55, title: "Laser Red Signature", desc: "The daytime running light that defines the entire experience." },
      { id: "hood", x: 46, y: 46, title: "Sculpted Hood", desc: "Power domes shaped by the inline-six beneath them." },
      { id: "splitter2", x: 30, y: 70, title: "Carbon Splitter", desc: "Front aero balance, finished in exposed weave." },
    ],
  },
];
