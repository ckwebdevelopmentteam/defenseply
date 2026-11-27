const facts = [
  {
    value: "45,000 sq. ft.",
    label: "Manufacturing Facility",
    image: "/assets/about/apgroupimage1.png",
    alt: "45,000 sq. ft. manufacturing facility",
  },
  {
    value: "WPC & PVC",
    label: "Composite Specialisation",
    image: "/assets/products/3-layer-wpc-board-structure.webp",
    alt: "WPC and PVC composite building materials",
  },
  {
    value: "KINFRA Park",
    label: "Kuttippuram, Kerala",
    image: "/assets/about/about-hero-facility.webp",
    alt: "KINFRA Industrial Park Kuttippuram Kerala facility",
  },
  {
    value: "AP Group & NGH Group",
    label: "Strategic Backing",
    image: "/assets/who-we-are/ap-group-building.jpg",
    alt: "Industrial infrastructure supporting the AP Group and NGH Group backing",
  },
];

export function AboutWho() {
  return (
    <section
      id="about-who"
      aria-label="Who we are"
      className="w-full bg-white px-[5%] max-sm:px-[4%] py-24 max-[768px]:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        {/* Header: Centered on desktop, left-aligned on mobile */}
        <div className="mx-auto mb-14 flex w-full max-w-[920px] flex-col gap-4 sm:gap-[25px] px-2.5 text-center max-[768px]:mb-10 max-phone:mb-8 max-phone:items-start max-phone:text-left max-phone:px-0 max-phone:max-w-full sm:items-center sm:text-center">
          <p className="text-fluid text-center max-phone:text-left">
            Who We Are
          </p>
          <h2 className="mx-auto max-w-[860px] text-center text-[clamp(28px,2.6vw,46px)] font-light leading-[1.12] tracking-[-0.02em] uppercase text-[#1a1a1a] max-phone:mx-0 max-phone:text-left">
            Redefining Building Materials
            <br className="hidden sm:inline" />
            {" "}Through Sustainable Innovation
          </h2>
        </div>

        {/* Editorial Description Block (900-1050px, Centered Container, Left-Aligned Text) */}
        <div className="mx-auto mb-16 lg:mb-20 max-w-[1000px] text-left max-[768px]:mb-12">
          {/* Lead Introductory Statement */}
          <p className="mb-8 text-[17.5px] leading-[1.68] font-normal text-[#242423] sm:text-[18.5px] max-[768px]:mb-6">
            <strong className="font-medium text-[#1a1a1a]">
              DEFENSEPLY INTERNATIONAL LLP
            </strong>{" "}
            is a new WPC manufacturing venture backed by the{" "}
            <strong className="font-medium text-[#1a1a1a]">AP Group and NGH Group</strong>
            , representing a strategic expansion into advanced composite
            building materials. NGH Group brings 40 years of experience in architectural product manufacturing and distribution, primarily plywood.
          </p>

          {/* Two-Column Editorial Company Description */}
          <div className="grid grid-cols-2 gap-10 lg:gap-14 max-[768px]:grid-cols-1 max-[768px]:gap-6 text-[14.5px] sm:text-[15px] leading-[1.8] text-[#555552]">
            <p>
              The company specialises in{" "}
              <strong className="font-medium text-[#1a1a1a]">
                Wood Polymer Composite (WPC)
              </strong>{" "}
              and{" "}
              <strong className="font-medium text-[#1a1a1a]">
                Polyvinyl Chloride (PVC)
              </strong>{" "}
              foam boards, doors, and frames — engineered to deliver the
              timeless warmth and aesthetic appeal of natural wood, while
              entirely eliminating traditional structural flaws such as water
              damage, termite degradation, and warping.
            </p>
            <p>
              Headquartered at our{" "}
              <strong className="font-medium text-[#1a1a1a]">
                45,000 sq. ft. facility
              </strong>{" "}
              within{" "}
              <strong className="font-medium text-[#1a1a1a]">
                KINFRA Industrial Park, Kuttippuram, Kerala
              </strong>
              , our operations harness cutting-edge extrusion technology to
              produce sustainable, durable, and resilient alternatives for
              modern construction and interior architecture.
            </p>
          </div>
        </div>

        {/* Architectural Specification Panels in 1 Horizontal Row */}
        <div className="grid grid-cols-4 gap-4 lg:gap-5 max-[1024px]:grid-cols-2 max-[520px]:grid-cols-1">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[4px] border border-black/10 bg-[#181818] p-7 lg:min-h-[285px] lg:p-8 max-[520px]:min-h-[190px] max-[520px]:p-5 transition-colors duration-300 hover:border-[#1c3f21]/60"
            >
              {/* Normalized background architectural image */}
              <img
                src={fact.image}
                alt={fact.alt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-center grayscale-[20%] contrast-[0.95] opacity-70 transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.02] group-hover:opacity-85"
              />

              {/* Subtle multi-stop gradient overlay supporting typography */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.72)_0%,rgba(17,17,17,0.38)_45%,rgba(17,17,17,0.85)_100%)] transition-opacity duration-300 group-hover:opacity-90" />

              {/* Subtle green accent indicator on hover at bottom */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#1c3f21] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Primary Value (Top/Left) */}
              <span className="relative z-10 text-[clamp(21px,1.55vw,28px)] font-light leading-[1.12] tracking-[-0.015em] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                {fact.value}
              </span>

              {/* Secondary Label (Bottom/Left) */}
              <span className="relative z-10 text-[10px] font-medium tracking-[0.18em] uppercase text-[#dedcd5] [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                {fact.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
