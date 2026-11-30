export const services = [
  { id: "graphics", media: ["/images/services/service-graphics.webp"] },
  { id: "localization", media: ["/images/services/service-localization.webp"] },
  { id: "socials", media: ["/images/services/service-socials.webp"] },
  { id: "corporate", media: ["/images/services/service-corporate.webp"] },
  { id: "pharma", media: ["/images/services/service-pharma.webp"] },
  { id: "audio", media: ["/images/services/service-audio.webp"] },
] as const satisfies readonly { id: string; media: readonly string[] }[];

export type Service = (typeof services)[number];
export type ServiceId = Service["id"];
