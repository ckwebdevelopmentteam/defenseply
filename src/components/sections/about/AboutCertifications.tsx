import { IsoCertificationCard } from "@/components/ui/IsoCertificationCard";

const additionalCertifications = [
  {
    title: "BIFMA",
    subtitle: "Furniture Standards",
    description: "Furniture industry performance and quality benchmarks.",
  },
  {
    title: "Green Pro Certified",
    subtitle: "Eco-Conscious Standards",
    description: "Evaluated for minimal lifecycle footprint and sustainable production practices.",
  },
  {
    title: "CE",
    subtitle: "European Conformity",
    description: "Meets stringent European health, safety, and environmental protection requirements.",
  },
];

export function AboutCertifications() {
  return (
    <section
      id="about-certifications"
      aria-labelledby="about-certifications-heading"
      className="w-full bg-white px-[5%] max-sm:px-[4%] py-24 max-[768px]:py-16 border-t border-black/5"
    >
      <div className="mx-auto w-full max-w-[1040px]">
        <header className="reveal-on-scroll mx-auto mb-9 max-w-[640px] text-center sm:mb-12">
          <h2
            id="about-certifications-heading"
            className="text-[clamp(28px,2.5vw,44px)] leading-[1.14] tracking-tight text-[#1a1a1a] font-sans font-semibold"
          >
            Certifications &amp; compliance
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[14px] leading-[1.65] text-[#666] sm:text-[15px]">
            DEFENSEPLY INTERNATIONAL LLP operates in compliance with
            internationally recognised quality, environmental, and occupational
            health &amp; safety benchmarks.
          </p>
        </header>

        <div className="reveal-on-scroll mb-8 sm:mb-10">
          <IsoCertificationCard />
        </div>

        <div className="reveal-on-scroll">
          <h3 className="mb-4 text-center text-[11px] font-semibold text-[#706656] font-sans tracking-tight">
            Additional certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {additionalCertifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-[4px] border border-[#E8E2D8] bg-[#FAF8F5] p-5 sm:p-6"
              >
                <div>
                  <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#9E7B5A]">
                    {cert.subtitle}
                  </span>
                  <h4 className="mt-1 mb-2 text-[16px] font-semibold text-[#161513] font-sans tracking-tight">
                    {cert.title}
                  </h4>
                  <p className="text-[12px] leading-[1.6] text-[#555047]">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
