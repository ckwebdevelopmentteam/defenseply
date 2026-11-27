/** Client-approved identity and contact details, shared across the website. */
export const company = {
  name: "DEFENSEPLY INTERNATIONAL LLP",
  tagline: "WPC | PVC",
  phones: [
    { number: "9544 235 222", href: "tel:+919544235222", label: "Primary" },
    { number: "9544 235 333", href: "tel:+919544235333", label: "Secondary" },
  ],
  email: "contact@defenseply.com",
  emailHref: "mailto:contact@defenseply.com",
  address: [
    "Kinfra Industrial Park, Kuttippuram,",
    "Malappuram Dist. Keralam - 679571",
  ],
  mapsHref: "https://share.google/Cg0KdQbKvwCjksVGI",
  whatsappHref: "https://wa.me/919544235222",
} as const;
