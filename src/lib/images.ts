import hero from "@/assets/img/hero.jpg";
import frames from "@/assets/img/frames.jpg";
import wooden from "@/assets/img/wooden.jpg";
import canvas from "@/assets/img/canvas.jpg";
import panel from "@/assets/img/panel.jpg";
import custom from "@/assets/img/custom.jpg";
import decor from "@/assets/img/decor.jpg";
import landscape from "@/assets/img/landscape.jpg";
import mandala from "@/assets/img/mandala.jpg";
import mirror from "@/assets/img/mirror.jpg";
import room2 from "@/assets/img/room2.jpg";
import room3 from "@/assets/img/room3.jpg";
import workshop from "@/assets/img/workshop.jpg";
import botanical from "@/assets/img/botanical.jpg";
import buddha from "@/assets/img/buddha.jpg";

// Seed images are stored as "img:<key>" so saved data survives rebuilt asset hashes.
export const IMAGES: Record<string, string> = {
  hero, frames, wooden, canvas, panel, custom, decor, landscape, mandala, mirror, room2, room3, workshop, botanical, buddha,
};

export function img(src: string | undefined): string {
  if (!src) return IMAGES["decor"] ?? "";
  if (src.startsWith("img:")) return IMAGES[src.slice(4)] ?? IMAGES["decor"] ?? "";
  return src;
}

export const IMAGE_KEYS = Object.keys(IMAGES).map((k) => `img:${k}`);
