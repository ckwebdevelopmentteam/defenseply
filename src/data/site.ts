export interface NavSubItem {
  title: string;
  href: string;
  description?: string;
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavSubItem[];
}

export const siteNavigation: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Applications", href: "/applications" },
  // { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact-us" },
];

export const footerGroups = [
  {
    title: "Corporate",
    links: [
      { name: "Corporate Governance", href: "/about" },
      { name: "Board of Directors", href: "/about" },
      { name: "Sustainability & ESG", href: "/about" },
      { name: "Careers & Human Capital", href: "/contact-us" },
    ],
  },
  {
    title: "Divisions & Media",
    links: [
      { name: "Advanced Polymers SBU", href: "/products" },
      { name: "Building Materials SBU", href: "/products" },
      { name: "Global Supply Chain & Trade", href: "/contact-us" },
      { name: "Insights & Perspectives", href: "/#blog" },
    ],
  },
  {
    title: "Infrastructure",
    links: [
      { name: "KINFRA Industrial Park Plant", href: "/about" },
      { name: "Manufacturing & Connections", href: "/about" },
      { name: "Center of Excellence R&D", href: "/#quality-testing" },
      { name: "Contact Corporate Headquarters", href: "/contact-us" },
    ],
  },
];

// Add profiles only when the client supplies their official URLs.
export const socialLinks: { name: string; icon: string; href: string }[] = [];
