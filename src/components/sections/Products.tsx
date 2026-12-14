"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { productCards } from "@/data/products";
import { Carousel, Arrow } from "@/components/ui/Carousel";

const productImageSizes =
  "(max-width: 600px) 87vw, (max-width: 1024px) 50vw, 33vw";

const productTaglines: Record<string, string> = {
  "pvc-foam-boards": "Calibrated cellular core with smooth surface.",
  "pvc-colour-boards": "Integral color finishes for modern spaces.",
  "wpc-boards": "Wood-polymer composite with high structural stability.",
  "wpc-door-frames": "Moisture-resistant architectural framing.",
  "wpc-window-frames": "Precision extruded weather-resistant profiles.",
  "wpc-doors": "Solid composite doors with termite resilience.",
  "3-layer-boards": "Co-extruded composite with reinforced surface.",
  "3-layer-wpc-board": "Triple-layer density for structural joinery.",
  "3-layer-wpc-colour-board": "Pre-finished designer architectural panels.",
};

export function Products({
  items = productCards,
}: {
  items?: typeof productCards;
} = {}) {
  return (
    <section
      id="products"
      data-section="products"
      className="page-bleed relative mb-30 max-md:mb-16 max-phone:mb-12 overflow-hidden border-b border-black/8 bg-[#f5f3ee] px-[38px] pt-12 pb-14 max-phone:px-5 max-phone:pt-8 max-phone:pb-10 max-md:px-5"
      aria-label="Our Products"
    >
      {/* Background Texture Image Layer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/products/productbgimage1-wide.webp"
          />
          <img
            src="/assets/products/productbgimage1.webp"
            alt=""
            aria-hidden="true"
            className="size-full object-cover object-center opacity-90"
          />
        </picture>
        {/* Soft edge gradients and ambient highlights for premium depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f3ee]/40 via-transparent to-[#f5f3ee]/60" />
        <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.7),transparent_70%)]" />
      </div>

      {/* Centered Heading with Description */}
      <div className="relative z-10 mx-auto mb-10 flex max-w-[840px] flex-col items-center text-center max-phone:mb-6">
        <h2 className="text-[clamp(32px,2.2vw,40px)] leading-[1.12] font-semibold uppercase antialiased tracking-tight text-ink mb-3 max-phone:mb-2 text-center">
          Our Products
        </h2>
        <p className="max-w-[780px] text-[clamp(18px,1.16vw,34px)] max-lg:text-[clamp(18px,2.2vw,34px)] font-light leading-[1.6] text-[#55534e] text-center mx-auto max-sm:text-[15px] max-sm:leading-[1.35] max-phone:text-[14px] max-phone:leading-[1.35] max-phone:max-w-[340px]">
          Calibrated cellular composite boards, moisture-resistant formulations, and precision-moulded architectural profiles engineered for dimensional stability in demanding interior and commercial applications.
        </p>
      </div>

      {/* Carousel with Custom Progress & Application-style Arrow Navigation */}
      <Carousel
        spacing={24}
        desktop={3}
        tablet={2}
        mobile={1.15}
        autoScroll={true}
        autoScrollInterval={3000}
        pauseOnHover={true}
        controls={(handle) => (
          <div className="relative z-10 mb-6 flex items-center justify-between border-t border-b border-black/10 py-3.5 max-phone:py-2.5">
            {/* Left: Counter & Sleek Track Line */}
            <div className="flex flex-1 items-center gap-5 max-phone:gap-3">
              <div className="flex items-baseline gap-1 text-sm font-sans whitespace-nowrap" aria-live="polite">
                <span className="font-semibold text-[#1a1a1a]">
                  {String(handle.page).padStart(2, "0")}
                </span>
                <span className="text-[#8c8984]">
                  / {String(handle.pages).padStart(2, "0")}
                </span>
              </div>

              {/* Progress Line */}
              <div className="relative h-[2px] w-full max-w-[480px] flex-1 overflow-hidden rounded-full bg-[#dcd8d1] max-phone:max-w-none">
                <div
                  className="h-full bg-[#1c3f21] transition-all duration-1000 ease-out"
                  style={{ width: `${(handle.page / handle.pages) * 100}%` }}
                />
              </div>
            </div>

            {/* Right: Application-style Arrows (no vertical divider in between) */}
            <div className="flex items-center gap-2 pl-5 text-[#1a1a1a] max-phone:pl-2">
              <Arrow
                direction="left"
                aria-label="Previous products"
                className="size-[33px] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-25"
                onClick={handle.previous}
                disabled={handle.page === 1}
              />
              <Arrow
                direction="right"
                aria-label="Next products"
                className="size-[33px] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-25"
                onClick={handle.next}
                disabled={handle.page === handle.pages}
              />
            </div>
          </div>
        )}
      >
        {items.map((item) => {
          const tagline =
            ("slug" in item && item.slug && productTaglines[item.slug as string]) ||
            ("tagline" in item && item.tagline) ||
            "Engineered for architectural excellence.";

          return (
            <div
              className="keen-slider__slide group relative flex aspect-[5/6] flex-col overflow-hidden rounded-[4px] bg-[#222] min-[1700px]:aspect-square"
              key={item.title}
            >
              <a
                href={item.href}
                className="relative block size-full overflow-hidden rounded-[4px] no-underline"
              >
                {/* Base Image */}
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={productImageSizes}
                  className="object-cover"
                />

                {/* Hover Secondary Image */}
                {"hoverImage" in item && item.hoverImage && (
                  <Image
                    src={item.hoverImage}
                    alt=""
                    fill
                    sizes={productImageSizes}
                    className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 motion-reduce:transition-none"
                  />
                )}

                {/* Dark Gradient Overlay for Readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/75" />

                {/* Card Body */}
                <div className="relative z-10 flex h-full flex-col justify-between p-7 max-phone:p-5 text-white">
                  {/* Top Meta */}
                  <div className="flex flex-col">
                    <span className="text-[11.5px] font-sans tracking-[1.5px] uppercase text-white/80 font-normal">
                      Defenseply
                    </span>
                    <span className="mt-1.5 mb-3 block h-[1px] w-6 bg-white/60" aria-hidden="true" />
                    <h3 className="text-[20px] max-phone:text-[18px] font-medium uppercase tracking-[0.5px] text-white leading-tight font-sans">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-[85%] text-[13px] leading-[1.5] text-white/80 font-normal font-sans">
                      {tagline}
                    </p>
                  </div>

                  {/* Bottom Link */}
                  <div className="flex items-center justify-between pt-4">
                    <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.5px] text-white/90 transition-colors group-hover:text-white font-sans">
                      Explore products
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              </a>
            </div>
          );
        })}
      </Carousel>

      <div className="relative z-10 mt-8 flex justify-center sm:mt-10">
        <Link
          href="/products/"
          className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#1c3f21] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#15321b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3f21]"
        >
          Explore Products
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
