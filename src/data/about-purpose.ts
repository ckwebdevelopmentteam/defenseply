export type MissionItemData = {
  id: "innovation" | "responsibility" | "quality" | "partnership";
  number: string;
  category: string;
  headingLines: readonly [string, string];
  description: string;
  preferredFileBase: string;
  preferredAlt: string;
  fallbackSrc: string;
  fallbackAlt: string;
  desktopObjectPosition: string;
  mobileObjectPosition: string;
};

export type AboutPurposeData = {
  vision: {
    label: string;
    headingLines: readonly [string, string];
    description: string;
    principles: readonly string[];
    desktopImageBase?: string;
    mobileImageBase?: string;
  };
  mission: {
    label: string;
    sequenceLabel: string;
    headingLines: readonly [string, string, string];
    description: string;
    items: readonly MissionItemData[];
  };
};

export const aboutPurposeData: AboutPurposeData = {
  vision: {
    label: "OUR VISION",
    headingLines: ["BETTER SPACES TODAY.", "BETTER POSSIBILITIES TOMORROW."],
    description:
      "Our vision is to help shape a future where thoughtfully engineered WPC and PVC materials support better spaces and a more considered use of resources.",
    principles: [
      "Thoughtful materials",
      "Practical innovation",
      "Long-term purpose",
    ],
    desktopImageBase: "assets/about/vision/vision-desktop",
    mobileImageBase: "assets/about/vision/vision-mobile",
  },
  mission: {
    label: "OUR MISSION",
    sequenceLabel: "01 — 04",
    headingLines: [
      "What we believe.",
      "What we build into",
      "every day.",
    ],
    description:
      "Four commitments guide how we develop materials, refine our processes and support the people who build with us.",
    items: [
      {
        id: "innovation",
        number: "01",
        category: "Innovation",
        headingLines: ["Think forward.", "Make better."],
        description:
          "Improve WPC and PVC solutions through thoughtful engineering, manufacturing refinement and practical innovation.",
        preferredFileBase: "assets/about/mission/innovation",
        preferredAlt: "Fabricator working on an assembled frame at a workbench.",
        fallbackSrc: "/assets/applications/creative/cnc-screens.webp",
        fallbackAlt:
          "Decorative CNC-routed geometric screens showcasing precise fabrication and detail",
        desktopObjectPosition: "50% 50%",
        mobileObjectPosition: "50% 50%",
      },
      {
        id: "responsibility",
        number: "02",
        category: "Responsibility",
        headingLines: ["Choose wisely.", "Use thoughtfully."],
        description:
          "Develop alternatives to conventional timber and work towards more considered use of materials and resources.",
        preferredFileBase: "assets/about/mission/responsibility",
        preferredAlt:
          "Hands holding a glass globe above a green forest floor.",
        fallbackSrc:
          "/assets/applications/interiors/living-room-partitions.webp",
        fallbackAlt:
          "Architectural living room partition screens fabricated from engineered composite boards",
        desktopObjectPosition: "50% 50%",
        mobileObjectPosition: "50% 50%",
      },
      {
        id: "quality",
        number: "03",
        category: "Quality",
        headingLines: ["Refine details.", "Build confidence."],
        description:
          "Focus on consistent manufacturing and dependable performance for the intended application.",
        preferredFileBase: "assets/about/mission/quality",
        preferredAlt:
          "A drill and assorted fasteners on a wood-grain surface.",
        fallbackSrc: "/assets/applications/interiors/built-in-storage.webp",
        fallbackAlt:
          "Built-in interior cabinetry and storage with clean joinery and finished edges",
        desktopObjectPosition: "50% 50%",
        mobileObjectPosition: "50% 50%",
      },
      {
        id: "partnership",
        number: "04",
        category: "Partnership",
        headingLines: ["Listen closely.", "Grow together."],
        description:
          "Support architects, fabricators, dealers and homeowners with informed material choices and responsive guidance.",
        preferredFileBase: "assets/about/mission/partnership",
        preferredAlt:
          "A showroom display with fluted and flat panel samples in several finishes.",
        fallbackSrc: "/assets/applications/commercial/office-furniture.webp",
        fallbackAlt:
          "Modern commercial office workstation setting with durable engineered board surfaces",
        desktopObjectPosition: "50% 50%",
        mobileObjectPosition: "50% 50%",
      },
    ],
  },
} as const;
