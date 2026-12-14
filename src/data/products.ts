import catalog from "./products.json";
import type { ProductDetail } from "@/types/product";
export type { ProductDetail } from "@/types/product";
export const products: ProductDetail[] = catalog;
export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
export const getAllProductSlugs = () => products.map((product) => product.slug);
const catalogProductOrder = [
  "pvc-foam-boards",
  "pvc-colour-boards",
  "wpc-boards",
  "3-layer-wpc-board",
  "3-layer-wpc-colour-board",
  "wpc-doors",
  "wpc-door-frames",
  "wpc-window-frames",
];

export const catalogProducts = catalogProductOrder.flatMap((slug) =>
  products.filter((product) => product.slug === slug),
);

export const productCards = catalogProducts.map((product) => ({
  ...product.card,
  title: product.title,
  slug: product.slug,
  tagline: product.tagline,
  href: `/products/${product.slug}`,
}));
