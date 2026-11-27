import { facilityStats, travelConnections, gccExportPlan } from "@/data/business";

export function AboutManufacturing() {
  return (
    <section
      id="about-manufacturing"
      aria-label="Manufacturing infrastructure"
      className="relative w-full overflow-hidden bg-[#1c1c1e] px-[5%] max-sm:px-[4%] py-24 text-white max-[768px]:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="mb-4 text-[10px] font-medium tracking-[.22em] uppercase text-white/50">
          Manufacturing Infrastructure
        </p>
        <div className="mb-14 grid grid-cols-[1fr_1fr] items-end gap-10 max-[768px]:grid-cols-1 max-[768px]:gap-6 max-[768px]:mb-10">
          <h2 className="text-[clamp(28px,2.5vw,44px)] leading-[1.14] font-light uppercase text-white">
            Built to Scale. Engineered to Perform.
          </h2>
          <p className="text-[15px] leading-[1.7] text-white/60 max-[768px]:max-w-none">
            Our plant at KINFRA Industrial Park,
            Kuttippuram is strategically designed with scalable capabilities to
            accommodate future expansion as market demand grows.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-px bg-white/10 border border-white/10 overflow-hidden rounded-[4px] max-[1024px]:grid-cols-2 max-[520px]:grid-cols-1">
          {facilityStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between bg-[#1c1c1e] px-7 py-8 max-[768px]:px-5 max-[768px]:py-6"
            >
              <span className="mb-3 block text-[clamp(18px,1.5vw,26px)] leading-[1.2] font-light text-white">
                {stat.value}
              </span>
              <span className="text-[11px] font-medium tracking-[.1em] uppercase text-white/45">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h3 className="mb-5 text-xl font-medium">Connections from Kuttippuram</h3>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {travelConnections.map((connection) => (
                <div key={connection.destination} className="border-t border-white/15 pt-4">
                  <dt className="text-base text-white/70">{connection.destination}</dt>
                  <dd className="mt-1 text-lg">
                    {connection.distance}{connection.time ? ` · ${connection.time}` : ""}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-white/60">Travel times are approximate and vary with route and traffic.</p>
          </div>
          <div id="gcc-export-plans" className="rounded border border-white/15 p-6">
            <h3 className="mb-3 text-xl font-medium">GCC export plans</h3>
            <p className="text-base leading-relaxed text-white/75">{gccExportPlan}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
