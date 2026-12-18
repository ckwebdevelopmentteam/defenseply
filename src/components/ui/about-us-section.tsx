"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BugOff,
  ClipboardCheck,
  Droplets,
  Hammer,
  PaintRoller,
  Wrench,
} from "lucide-react";

const materialBenefits = [
  {
    icon: Droplets,
    title: "Moisture resistance",
    description: "WPC and PVC boards resist moisture absorption in humid spaces such as kitchens and bathrooms.",
  },
  {
    icon: BugOff,
    title: "Termite resistance",
    description: "Our composite boards resist termite damage in cabinetry, furniture, and other interior joinery.",
  },
  {
    icon: Wrench,
    title: "Strong screw holding",
    description: "High-density WPC boards hold screws firmly for hinges, fittings, and assembled joinery.",
  },
];

const fabricationBenefits = [
  {
    icon: Hammer,
    title: "Works with standard tools",
    description: "Cut, drill, and route our boards using standard carpentry tools for custom shapes and detailing.",
  },
  {
    icon: PaintRoller,
    title: "Finishes to suit the project",
    description: "Choose smooth PVC boards for painting or laminating, or select a pre-finished colour board.",
  },
  {
    icon: ClipboardCheck,
    title: "In-house quality checks",
    description: "At our Kuttippuram facility, we check boards for consistent thickness, density, and finish.",
  },
];

function BenefitList({ benefits }: { benefits: typeof materialBenefits }) {
  return (
    <ul className="divide-y divide-[#e4e5df]">
      {benefits.map(({ icon: Icon, title, description }) => (
        <li key={title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e8ede6] text-[#1c3f21]">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold leading-snug text-[#163326] font-sans tracking-tight">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4b514a]">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function WhyChooseDefenseply() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about-section"
      aria-labelledby="why-choose-defenseply-title"
      className="bg-[#f7f8f4] px-6 py-16 sm:py-20 lg:py-24"
    >
      <motion.div
        className="mx-auto max-w-6xl"
        initial={reduceMotion ? false : { opacity: 0.85, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="why-choose-defenseply-title"
            className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight text-[#163326] font-sans"
          >
            Why Choose Defenseply?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#4b514a] sm:text-lg">
            We manufacture WPC and PVC boards, doors, and frames in Kerala with
            the needs of fabricators, designers, and builders in mind.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-[1fr_0.9fr_1fr] lg:gap-10">
          <figure className="relative order-first mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-lg bg-[#e8ede6] sm:col-span-2 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-start-1">
            <Image
              src="/assets/products/3-layer-wpc-board-structure.webp"
              alt="Defenseply WPC boards showing their smooth faces and composite edges"
              fill
              sizes="(max-width: 370px) calc(100vw - 48px), 320px"
              className="object-cover"
            />
          </figure>
          <div className="lg:col-start-1 lg:row-start-1">
            <BenefitList benefits={materialBenefits} />
          </div>
          <BenefitList benefits={fabricationBenefits} />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:mt-12">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#1c3f21] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#15321a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3f21]"
          >
            Explore products <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex min-h-11 items-center rounded-[4px] px-6 py-3 text-sm font-medium text-[#1c3f21] underline decoration-[#1c3f21]/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3f21]"
          >
            Talk to our team
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
