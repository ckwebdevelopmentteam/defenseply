import { div as MotionDiv } from "framer-motion/client";
import Image from "next/image";
import Link from "next/link";
import { SpinningText } from "@/components/ui/spinning-text-02";

export function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      data-section="who-we-are"
      aria-labelledby="who-we-are-title"
      className="bg-white"
    >
      <div className="px-6 py-20 sm:py-24 lg:py-28">
        <MotionDiv
          className="mx-auto grid max-w-7xl gap-8 pb-[60px] motion-reduce:transform-none! motion-reduce:opacity-100! sm:pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-10 lg:gap-16"
          initial={{ opacity: 0.8, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] md:aspect-auto">
            <Image
              src="/assets/about/about-hero-defenseply.webp"
              alt="Rendering of the Defenseply WPC and PVC manufacturing facility"
              fill
              sizes="(min-width: 1328px) 594px, (min-width: 768px) 46vw, calc(100vw - 48px)"
              className="object-cover object-[58%_center]"
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6e685e]">
              About us
            </p>
            <h2
              id="who-we-are-title"
              className="mt-3 font-sans text-[clamp(2.375rem,6vw,4rem)] font-semibold leading-tight tracking-tight text-[#161513]"
            >
              Defenseply
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-[#555047] sm:text-lg">
              Defenseply International LLP manufactures WPC and PVC building materials
              at KINFRA Industrial Park in Kuttippuram, Kerala. Backed by AP Group and
              NH Group, we produce PVC foam boards, WPC boards, doors, and frames
              for residential and commercial projects. Our boards are used in
              cabinetry, partitions, and interior fit-outs, while our doors and
              frames serve areas where moisture resistance and dimensional stability
              matter. We focus on consistent finishes and dimensions that make our
              products practical to specify and install.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#1c3f21] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#15321a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3f21]"
            >
              More about us
            </Link>
          </div>
        </MotionDiv>
      </div>

      {/* Horizontal Divider with Subtle, Narrow Center Dip matching Reference Image 2 */}
      <div className="relative w-full bg-white select-none">
        {/* Understated Circular Brand Badge centered on the baseline, extending into upper section */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 -translate-y-1/2 z-10">
          <div className="size-[120px] sm:size-[128px] rounded-full flex items-center justify-center relative group cursor-pointer">
            <SpinningText
              text="• DEFENSEPLY • BUILT FOR THE WAY WE BUILD • "
              radius={40}
              fontSize={11.5}
              speed={22}
              direction="normal"
              className="text-[#8C7356] size-full font-semibold"
            >
              <div className="flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/assets/logo/logodpspinner.png"
                  alt="Defenseply Brown Monogram Logo"
                  width={52}
                  height={74}
                  className="h-8 sm:h-9 w-auto object-contain select-none"
                />
              </div>
            </SpinningText>
          </div>
        </div>

        {/* Mostly straight horizontal edge with smooth, rounded downward curve and generous clearance around spinner */}
        <div className="relative w-full flex items-start">
          <div className="flex-1 h-[86px] bg-[#F5F2EB] border-t border-[#E5E0D6]" />
          <div className="shrink-0 w-[260px] h-[86px]">
            <svg
              width="260"
              height="86"
              viewBox="0 0 260 86"
              fill="none"
              className="block w-full h-full"
            >
              {/* Soft warm cream fill under the shallow curve */}
              <path
                d="M 0,0 C 45,0 74,82 130,82 C 186,82 215,0 260,0 L 260,86 L 0,86 Z"
                fill="#F5F2EB"
              />
              {/* Subtle 1px boundary stroke matching horizontal line */}
              <path
                d="M 0,0 C 45,0 74,82 130,82 C 186,82 215,0 260,0"
                stroke="#E5E0D6"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
          <div className="flex-1 h-[86px] bg-[#F5F2EB] border-t border-[#E5E0D6]" />
        </div>
      </div>

      {/* Centered Serif Corporate Achievement Section on Cream Background */}
      <div className="relative w-full bg-[#F5F2EB] pt-5 pb-14 sm:pb-16 max-phone:pb-10 text-center px-6">
        <div className="max-w-4xl mx-auto">
          {/* Eyebrow Accent */}
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
            <span className="h-[1px] w-8 sm:w-14 bg-[#8C7356]/40" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7A6B58]">
              CORPORATE MILESTONES &amp; INDUSTRIAL ACHIEVEMENTS
            </span>
            <span className="h-[1px] w-8 sm:w-14 bg-[#8C7356]/40" />
          </div>

          {/* 4-Line Achievement Content extracted from Architecture Brief & AP Group Heritage */}
          <div className="space-y-2.5 sm:space-y-3.5 font-serif select-none">
            {/* Line 1: Corporate Backing & Industry Legacy */}
            <h3 className="text-[clamp(21px,2.6vw,36px)] text-[#24211D] leading-[1.24] font-sans font-semibold tracking-tight">
              Industrial manufacturing heritage backed by AP Group &amp; NH Group
            </h3>

            {/* Line 2: Advanced Manufacturing Facility */}
            <p className="text-[clamp(17px,2.1vw,28px)] font-normal text-[#4A443C] leading-[1.3] tracking-[-0.005em]">
              Precision Extrusion Plant at KINFRA Industrial Park
            </p>

            {/* Line 3: Material Science Innovation */}
            <p className="text-[clamp(17px,2.1vw,28px)] font-normal text-[#4A443C] leading-[1.3] tracking-[-0.005em]">
              Pioneering 100% Water, Fire &amp; Termite Proof Advanced Composites
            </p>

            {/* Line 4: Certified Global Compliance */}
            <div className="flex items-center justify-center gap-3 sm:gap-5 pt-1.5 sm:pt-2">
              <span className="h-[1px] w-8 sm:w-16 bg-[#7A7367]/40" />
              <p className="text-[clamp(14.5px,1.8vw,23px)] font-normal tracking-[0.04em] uppercase text-[#8C7356]">
                Engineered To International ISO 9001 · 14001 · 45001 Standards
              </p>
              <span className="h-[1px] w-8 sm:w-16 bg-[#7A7367]/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
