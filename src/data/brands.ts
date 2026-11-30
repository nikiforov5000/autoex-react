/**
 * Brands shown in the "Brands we have worked with" strip.
 *
 * `logo` is optional: a brand without one renders its name as a text wordmark.
 * The PNGs in public/images/brands/ are cut from assets/brand-logo-grid.png by
 * scripts/cut-brand-logos.py. To add a brand by hand, drop an SVG (preferred)
 * or a transparent PNG there and set `logo: "/images/brands/<file>"`.
 *
 * The strip hides itself when this list is empty.
 */
export interface Brand {
  id: string;
  name: string;
  logo?: string;
}

export const brands: readonly Brand[] = [
  { id: "loreal", name: "L'Oréal", logo: "/images/brands/loreal.png" },
  { id: "maybelline", name: "Maybelline", logo: "/images/brands/maybelline.png" },
  { id: "nyx", name: "NYX", logo: "/images/brands/nyx.png" },
  { id: "alpen-gold", name: "Alpen Gold", logo: "/images/brands/alpen-gold.png" },
  { id: "milka", name: "Milka", logo: "/images/brands/milka.png" },
  { id: "ferrero", name: "Ferrero", logo: "/images/brands/ferrero.png" },
  { id: "nutella", name: "Nutella", logo: "/images/brands/nutella.png" },
  { id: "pepsi", name: "Pepsi", logo: "/images/brands/pepsi.png" },
  // Taken from the service collages; delete any that should not be shown.
  { id: "nesquik", name: "Nesquik", logo: "/images/brands/nesquik.png" },
  { id: "lipton", name: "Lipton", logo: "/images/brands/lipton.png" },
  { id: "coca-cola", name: "Coca-Cola", logo: "/images/brands/coca-cola.png" },
  { id: "sprite", name: "Sprite", logo: "/images/brands/sprite.png" },
  { id: "actimel", name: "Actimel", logo: "/images/brands/actimel.png" },
  { id: "activia", name: "Активиа", logo: "/images/brands/activia.png" },
  { id: "rastishka", name: "Растишка", logo: "/images/brands/rastishka.png" },
  { id: "danone", name: "Danone", logo: "/images/brands/danone.png" },
];
