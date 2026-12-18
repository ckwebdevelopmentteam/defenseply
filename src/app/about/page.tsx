import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutWho } from "@/components/sections/about/AboutWho";
import { About } from "@/components/sections/About";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { AboutVisionMission } from "@/components/sections/about/AboutVisionMission";
import { AboutValues } from "@/components/sections/about/AboutValues";
import { AboutManufacturing } from "@/components/sections/about/AboutManufacturing";
import { AboutCertifications } from "@/components/sections/about/AboutCertifications";

export const metadata: Metadata = {
  title: "About Us | DEFENSEPLY INTERNATIONAL LLP",
  description:
    "Learn about DEFENSEPLY INTERNATIONAL LLP, backed by AP Group and NH Group, manufacturing WPC and PVC building materials at KINFRA Industrial Park, Kuttippuram, Kerala.",
};

export default function AboutPage() {
  return (
    <main
      id="main-content"
      className="about-page overflow-x-clip"
    >
      <ScrollReveal />
      <AboutHero />
      <AboutWho />
      <AboutStory />
      <About />
      <AboutVisionMission />
      <AboutValues />
      <AboutManufacturing />
      <AboutCertifications />
    </main>
  );
}
