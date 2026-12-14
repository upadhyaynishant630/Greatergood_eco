/**
 * Homepage section content & editorial copy matching homepage.docx flow:
 * 1. Banner (ethical sustainable plantbased)
 * 2. Shop Categories
 * 3. Sustainability (Certifications)
 * 4. Why Greatergood / Mission & Values
 * 5. Journal (Blog)
 * 6. Social Media + Newsletter
 * 7. Product Details ("It's in the little details")
 */

export const homeBanner = {
  eyebrow: "Ethical • Sustainable • Plant-Based",
  headline: "greatergood has a Mission. And It's Bigger Than Just Fashion.",
  headlineEmphasis: "Bigger Than Just Fashion.",
  lead: "At greatergood, we're choosing a different path. Every piece we create is designed with intention — reducing waste, respecting materials, and rethinking how clothing should exist in a modern world. From fiber to finish, our process prioritizes smarter production, responsible sourcing, and garments made to be worn longer, not replaced sooner.",
  subQuote: "Because sustainability shouldn't be an afterthought — it should be the foundation.",
  desktopImage: "https://greatergoodeco.com/wp-content/uploads/2026/12/GG-home-banner.jpg",
  mobileImage: "https://greatergoodeco.com/wp-content/uploads/2026/12/greatergood-mobile-version-new.jpg",
  floatingCard: {
    eyebrow: "Made in India, For the World",
    title: "Wear More. Waste Less.",
    copy: "Designed using GOTS-certified fabrics in a SMETA 4-Pillar audited manufacturing facility.",
    stats: [
      { value: "36", label: "Wholesale Styles" },
      { value: "8", label: "Global Audits" },
      { value: "0%", label: "Plastic Packaging" },
    ],
  },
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

export const homeValues = {
  eyebrow: "Why Greatergood",
  title: "Designed for a good time and a long time.",
  lead: "Brand values articulate the principles that guide every stitch, fibre selection, dye bath, and partnership. Intentional, warm, restrained, and deeply crafted.",
  cards: [
    {
      title: "Ethical & Fair",
      subtitle: "Ethical production. Made by people who are paid fairly and treated even better.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Ethical-fabric.jpeg",
      to: "/ethical",
    },
    {
      title: "Plant-Based Fibres",
      subtitle: "Better materials that love you & the planet. Biodegradable, breathable, renewable.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Fabrics-1.jpg",
      to: "/fabrics",
    },
    {
      title: "Zero-Waste Craft",
      subtitle: "Packaging that's made to disappear — cornstarch, seed paper, and leftover cloth.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/02/Zero-waste.jpg",
      to: "/impact",
    },
    {
      title: "Certified Integrity",
      subtitle: "Only digital impressions. Every claim is verified by independent global audits.",
      image: "https://greatergoodeco.com/wp-content/uploads/2026/08/Factory-Page-1.jpg",
      to: "/certifications",
    },
  ],
};

export const homeTomatoManifesto = {
  eyebrow: "Our Founding Philosophy",
  quote: "We do not inherit the Earth from our ancestors — we borrow it from our children.",
  body: "Together, we'll bring thoughtful plant-based textiles, azo-free natural dyes, and zero-waste silhouettes to conscious wardrobes and private-label partners worldwide.",
  ctaLabel: "Explore Private Label",
  ctaTo: "/private-label",
};

export const homeProductDetails = {
  eyebrow: "Craftsmanship",
  title: "It's in the little details",
  lead: "Clothes designed to move through time — not trends. Made to stay relevant, season after season.",
  pillars: [
    {
      number: "01",
      title: "Sustainable Lining",
      body: "100% recycled cotton and vegan silk linings ensure zero synthetic polyester ever touches your skin.",
    },
    {
      number: "02",
      title: "Certified Factory",
      body: "Produced inside an ISO 9001, ISO 14001, SA 8000 & SMETA 4-Pillar audited atelier in India.",
    },
    {
      number: "03",
      title: "Eco-Friendly Trims",
      body: "Natural shell buttons, carved wooden closures, and responsibly sourced biodegradable threads.",
    },
    {
      number: "04",
      title: "Fabric Reports & GSM",
      body: "Full fibre traceability, GSM verification, and environmental savings metrics on every single product.",
    },
  ],
};
