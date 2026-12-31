/**
 * Central Greatergood Eco brand configuration, navigation, and footer architecture.
 * Matches homepage.docx header & footer flow and greatergoodeco.com metadata.
 */

export const siteConfig = {
  name: "greatergood",
  legalName: "greatergood eco",
  brandSubtitles: ["Made with Purpose", "Thoughtfully Made", "Mindfully Crafted"],
  tagline: "Sustainable Fashion & Ethical Private Label Manufacturing from India, for the World.",
  description:
    "End-to-end sustainable apparel & private-label manufacturing using plant-based, GOTS-certified, and ahimsa fabrics inside a SMETA 4-Pillar audited facility.",
  logoUrl:
    "https://greatergoodeco.com/wp-content/uploads/2025/10/greater-good-new-logo-Photoroom.png",
  contactEmail: import.meta.env["VITE_CONTACT_EMAIL"] || "hello@greatergoodeco.com",
  grievanceEmail: "hello@greatergoodeco.com",
  contactPhone: import.meta.env["VITE_CONTACT_PHONE"] || "+91 98200 00000",
  whatsappNumber: "918104668003",
  country: "India",
  contactEndpoint: import.meta.env["VITE_CONTACT_ENDPOINT"] ?? "",
  ctaLabel: "Wholesale Enquiry",
  ctaTo: "/contact",
  social: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/greatergoodeco?igsh=enYxcWJ2d3Q0a3lj",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "https://youtube.com/@greatergoodeco?si=il9aldb_YJ3zZIRY",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/share/1CM5w6ps2e/?mibextid=wwXIfr",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/greatergoodeco/",
    },
  ],
};

export const navigation = [
  { label: "Shop", to: "/shop" },
  {
    label: "Sustainability",
    to: "/certifications",
    hasDropdown: true,
    children: [
      {
        label: "Overview",
        summary: "The whole journey, from fibre to finished garment.",
        to: "/sustainability",
      },
      {
        label: "Certifications",
        summary: "8 international standards: GOTS, GRS, SA 8000, SMETA & ISO.",
        to: "/certifications",
      },
      {
        label: "Our Values",
        summary: "Zero-waste intent, plant-based fibres, and mindful living.",
        to: "/our-values",
      },
      {
        label: "Fabrics",
        summary: "Hemp, Kala Cotton, Vegan Silk, Bamboo, Eucalyptus & Wool.",
        to: "/fabrics",
      },
      {
        label: "Dyes",
        summary: "Azo-free, vegetable & low-impact botanical dye baths.",
        to: "/dyes",
      },
      {
        label: "Impact",
        summary: "Zero-waste pattern cutting, microplastic-free & compostable.",
        to: "/impact",
      },
      {
        label: "Ethical & Factory",
        summary: "SMETA 4-Pillar audited production unit & artisan welfare.",
        to: "/ethical",
      },
    ],
  },
  { label: "About Us", to: "/about" },
  { label: "Private Label", to: "/private-label" },
  { label: "Journal", to: "/journal" },
  { label: "Contact Us", to: "/contact" },
];

export const footerColumns = [
  {
    title: "Navigation",
    links: [
      { label: "Home", to: "/" },
      { label: "Shop Wholesale", to: "/shop" },
      { label: "Private Label", to: "/private-label" },
      { label: "About Us", to: "/about" },
      { label: "Fabrics Library", to: "/fabrics" },
      { label: "Certifications", to: "/certifications" },
      { label: "Journal", to: "/journal" },
    ],
  },
  {
    title: "Stockists",
    links: [
      { label: "All Stockists", to: "/stockists" },
      { label: "Faire Marketplace", to: "/stockists" },
      { label: "Wolf & Badger", to: "/stockists" },
      { label: "The Iconic", to: "/stockists" },
      { label: "Brown Living", to: "/stockists" },
    ],
  },
  {
    title: "Contact Us",
    links: [
      { label: "Wholesale Enquiry", to: "/contact" },
      { label: "Private Label Brief", to: "/private-label" },
      { label: "Wholesale & Trade FAQs", to: "/faq" },
      { label: "hello@greatergoodeco.com", href: "mailto:hello@greatergoodeco.com" },
    ],
  },
  {
    title: "Policies & Legal",
    links: [
      { label: "Sustainability Guidelines", to: "/our-values" },
      { label: "Return Policy", to: "/returns" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms-conditions" },
    ],
  },
];

export const announcementConfig = {
  intervalMs: 4500,
  showStatusDot: true,
  messages: [
    {
      id: "certified",
      text: "GOTS-Certified Fabrics • SMETA 4-Pillar Audited Manufacturing Facility in India",
      linkLabel: "View Certifications",
      to: "/certifications",
    },
    {
      id: "brand-values",
      text: "Thoughtfully Made • Ethical • Plant-Based",
      linkLabel: "Discover Our Values",
      to: "/our-values",
    },
    {
      id: "wholesale",
      text: "Explore 36 Plant-Based Apparel Styles Ready for Global Wholesale",
      linkLabel: "Browse Catalog",
      to: "/shop",
    },
  ],
};