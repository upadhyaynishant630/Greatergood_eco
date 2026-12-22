/**
 * Homepage section content & editorial copy matching homepage.docx flow:
 * 1. Banner (ethical sustainable plantbased)
 * 2. Shop Categories
 * 3. Shop by Fabric
 * 4. Sustainability (Certifications)
 * 5. Why Greatergood / Mission & Values
 * 6. Journal (Blog)
 * 7. Product Details
 * 8. Instagram Posts
 * 9. Newsletter
 */

export const homeBanner = {
  keywords: ["Ethical", "Sustainable", "Plant-Based"],
  headline: "Designed for a good time and a long time.",
  supportingText: "Thoughtfully made with plant-based fabrics and care.",
  ctaLabel: "Explore the collection",
  desktopImage: "https://greatergoodeco.com/wp-content/uploads/2026/12/GG-home-banner.jpg",
  mobileImage:
    "https://greatergoodeco.com/wp-content/uploads/2026/12/greatergood-mobile-version-new.jpg",
};

export const homeCategoryCards = [
  {
    id: "dresses",
    title: "Dresses",
    count: "14 Products",
    image: "https://greatergoodeco.com/wp-content/uploads/2026/10/Belted-Pleated-Shirtdress-1.jpg",
    to: "/shop?category=dresses",
  },
  {
    id: "tunics-and-shirts",
    title: "Tunics & Shirts",
    count: "11 Products",
    image: "https://greatergoodeco.com/wp-content/uploads/2025/12/GG-14-1.jpg",
    to: "/shop?category=tunics-and-shirts",
  },
  {
    id: "bottoms",
    title: "Bottoms",
    count: "7 Products",
    image: "https://greatergoodeco.com/wp-content/uploads/2025/12/GG-27-Trouser-1-2.jpg",
    to: "/shop?category=bottoms",
  },
  {
    id: "co-ord-sets",
    title: "Co-ord Sets",
    count: "3 Products",
    image: "https://greatergoodeco.com/wp-content/uploads/2025/12/GG-29-Co-ord-set-1-1.jpg",
    to: "/shop?category=co-ord-sets",
  },
  {
    id: "jackets-and-blazers",
    title: "Jackets & Blazers",
    count: "1 Product",
    image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Tailored-Blazer-1.jpg",
    to: "/shop?category=jackets-and-blazers",
  },
];

export const homeFabricGuide = {
  title: "Shop by Fabric",
};

export const homeValues = {
  eyebrow: "Our Values",
  title: "Guided by what matters.",
  lead: "Our values shape the choices we make, the details we keep, and the standards we hold ourselves to.",
  cards: [
    {
      title: "Intentionality",
      subtitle: "Every element has purpose.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Ethical-fabric.jpeg",
      to: "/our-values",
    },
    {
      title: "Warmth",
      subtitle: "Emotional depth and human feeling.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Fabrics-1.jpg",
      to: "/our-values",
    },
    {
      title: "Restraint",
      subtitle: "Fewer elements, chosen well.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Zero-waste.jpg",
      to: "/our-values",
    },
    {
      title: "Craft",
      subtitle: "Respect for detail, material, and construction.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/08/Factory-Page-2.jpg",
      to: "/our-values",
    },
  ],
};

export const homeProductShowcase = {
  eyebrow: "Product Details",
  title: "Explore the collection.",
  ctaLabel: "Shop all",
};

export const homeInstagramFeed = {
  eyebrow: "On Instagram",
  title: "Good things, shared.",
  ctaLabel: "Follow @greatergoodeco",
};
