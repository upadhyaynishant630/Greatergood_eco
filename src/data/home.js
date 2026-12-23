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
    image: "https://greatergoodeco.com/wp-content/uploads/2026/07/Black-Dress-2.jpg",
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

export const homeInstagramPosts = [
  {
    id: "DhNaZqVDU8f",
    image:
      "https://scontent.cdninstagram.com/v/t51.82787-15/966320201_17971692993229919_4738605779570289862_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=107&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=2Jepq3bAKzMQ7kNvwGvGaoE&_nc_oc=AdommpHCbzWN_rzBhOQUseWK_ykXxn6qydc3kk3KEaYLWND2F2UxM6NV-YkbVX8FOWt_xYwO-o2pUFWwBUbGqdD3&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=YNa1x7UWhQ8N5W8N2VUSWw&_nc_ss=7b70f&_nc_ct=FQQlFBUKLDwVChUCAAAA&oh=00_AQVbDDjFKwfgMssK2LIf56rl6CI-gOqidfqwFnnFu_eT4A&oe=6B3112FA",
    link: "https://www.instagram.com/p/DhNaZqVDU8f/",
    alt: "Latest Greatergood Instagram post, December 21, 2026",
    timestamp: "2026-12-21T00:00:00.000Z",
  },
  {
    id: "DhFyMUlNZYm",
    image:
      "https://scontent.cdninstagram.com/v/t51.82787-15/966320090_2667344470446350_7126299298287638645_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=111&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=uJ5jVfQwza0Q7kNvwEPx01o&_nc_oc=AdpDvQLB8sa-VW3twv0kqwXw08gx1eXecEnK_sTMXN9bcxnTV_8YIcxZtb6jIf7NlQj_VkN_hTt9B-rzcalaDf-V&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=YNa1x7UWhQ8N5W8N2VUSWw&_nc_ss=7b70f&_nc_ct=FQQlBhUKLDwVChUMAAAA&oh=00_AQWkm0ZSp2axnAD4AZMyOpGjkKykFas3w56_5TKQTmc56Q&oe=6B312539",
    link: "https://www.instagram.com/reel/DhFyMUlNZYm/",
    alt: "Greatergood Instagram Reel, December 18, 2026",
    timestamp: "2026-12-18T00:00:00.000Z",
  },
  {
    id: "DhDLWPrtMmG",
    image:
      "https://scontent.cdninstagram.com/v/t51.82787-15/966321140_17971164159229919_9069681654370188705_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=109&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=-WyiJy6_CqkQ7kNvwGjhmRz&_nc_oc=AdqrbrdcVbc3AvMLsUpJucrsEwXPauU6YcIOaE7YwhOBXVJl3ldsSsCBTzoWgxUqvtlsZ80_AgmBH1u2hzFVo4zk&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=YNa1x7UWhQ8N5W8N2VUSWw&_nc_ss=7b70f&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQV7xby818DU7PD6slvfO6Bh1IiQ0xDcBQGPvBVA_Ug5Uw&oe=6B313451",
    link: "https://www.instagram.com/p/DhDLWPrtMmG/",
    alt: "Greatergood Instagram post, December 17, 2026",
    timestamp: "2026-12-17T00:00:00.000Z",
  },
  {
    id: "DgzmBhOtRmI",
    link: "https://www.instagram.com/reel/DgzmBhOtRmI/",
    alt: "Greatergood Instagram Reel, December 11, 2026",
    timestamp: "2026-12-11T00:00:00.000Z",
  },
  {
    id: "DgaK6FqmB5U",
    link: "https://www.instagram.com/p/DgaK6FqmB5U/",
    alt: "Greatergood Instagram post, December 1, 2026",
    timestamp: "2026-12-01T00:00:00.000Z",
  },
];
