const values = [
  {
    title: "Sustainability",
    description:
      "Committed to preserving forest timber resources, lower carbon footprints, and recyclable composite product lifecycles.",
  },
  {
    title: "Precision & quality",
    description:
      "Rigorous quality control at every stage of extrusion, blending, and surface finishing.",
  },
  {
    title: "Integrity",
    description:
      "Transparent commercial practices, reliable delivery, and long-term partnerships with dealers and clients.",
  },
  {
    title: "Customer-centric innovation",
    description:
      "Developing continuous solutions tailored to modern architectural demands, custom textures, and precise specifications.",
  },
];

export function AboutValues() {
  return (
    <section
      id="about-values"
      aria-label="Core values"
      className="w-full bg-[#f4f3ef] px-[5%] max-sm:px-[4%] py-24 max-[768px]:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="reveal-on-scroll mb-12 flex items-end justify-between gap-6 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4">
          <div>
            <p className="mb-4 text-[10px] font-medium tracking-[.22em] uppercase text-[#979793]">
              Core Values
            </p>
            <h2 className="text-[clamp(28px,2.5vw,44px)] leading-[1.14] text-[#1a1a1a] font-sans font-semibold tracking-tight">
              What we stand for
            </h2>
          </div>
        </div>

        <div className="reveal-on-scroll grid grid-cols-4 gap-5 max-[1024px]:grid-cols-2 max-[520px]:grid-cols-1">
          {values.map((value, i) => (
            <article
              key={value.title}
              className="relative flex flex-col overflow-hidden rounded-[4px] border border-black/6 bg-[#f7f8f9] px-7 py-8 transition-[transform,box-shadow] duration-350 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_#0000000f] max-[768px]:px-6 max-[768px]:py-7"
            >
              {/* Number accent */}
              <span className="mb-6 block text-[10px] font-medium tracking-[.2em] uppercase text-[#979793]">
                0{i + 1}
              </span>
              <h3 className="mb-4 text-[13px] text-[#1a1a1a] font-sans font-semibold tracking-tight">
                {value.title}
              </h3>
              <p className="mt-auto text-[13px] leading-[1.7] text-[#666]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
