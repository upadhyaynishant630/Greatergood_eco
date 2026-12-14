/**
 * Complete FAQ database covering ALL 43 questions from contact us + faq/faq questions.docx
 * plus direct consumer order questions from greatergoodeco.com/faqs.
 */

export const faqCategories = [
  "All",
  "Company & Sourcing",
  "Wholesale & MOQ",
  "Pricing & Payment",
  "Fabrics & Quality",
  "Shipping & Customs",
  "Orders, Returns & Media",
];

export const faqsList = [
  // Company & Sourcing
  {
    category: "Company & Sourcing",
    question: "Where is greatergood based?",
    answer:
      "greatergood eco is based in India, where our design studio, fabric sourcing network, and SMETA 4-Pillar audited garment manufacturing facility operate closely alongside local artisan cooperatives.",
  },
  {
    category: "Company & Sourcing",
    question: "Which countries does greatergood currently serve?",
    answer:
      "We serve boutiques, fashion brands, marketplaces, and conscious consumers worldwide — including Europe, the UK, North America, Australia, New Zealand, Japan, and India.",
  },
  {
    category: "Company & Sourcing",
    question: "Are all products made using plant-based materials?",
    answer:
      "Our core collections are crafted from 100% plant-based and cellulosic fibres (hemp, organic/Kala cotton, recycled cotton, bamboo, eucalyptus lyocell, and vegan silk) as well as cruelty-free ahimsa textiles and free-grazing Himalayan sheep wool for winter tailoring.",
  },
  {
    category: "Company & Sourcing",
    question: "Who can become a wholesale partner?",
    answer:
      "Independent boutiques, sustainable fashion brands, online marketplaces, department stores, and lifestyle or hospitality brands seeking ethical plant-based collections or private-label manufacturing.",
  },
  {
    category: "Company & Sourcing",
    question: "How do I apply to become an authorized stockist?",
    answer:
      "Submit an application through our Contact Us form selecting 'Wholesale' or 'Partnership / Collaboration', or connect with our wholesale catalog via Faire and Wolf & Badger.",
  },
  {
    category: "Company & Sourcing",
    question: "What product categories are available for wholesale?",
    answer:
      "Our wholesale catalog spans Dresses (14 styles), Tunics & Shirts (11 styles), Bottoms & Skirts (7 styles), Co-ord Sets (3 styles), and Tailored Jackets & Blazers, plus custom private-label silhouettes.",
  },
  {
    category: "Company & Sourcing",
    question: "How often are new collections introduced?",
    answer:
      "We introduce two primary seasonal edits per year (Spring/Summer and Autumn/Winter) alongside evergreen capsule silhouettes designed for multi-season longevity rather than disposable fast-fashion drops.",
  },

  // Wholesale & MOQ
  {
    category: "Wholesale & MOQ",
    question: "Can I order a combination of different styles and collections in one order?",
    answer:
      "Yes. For ready-to-order wholesale catalog styles, buyers can curate a mixed assortment across categories, silhouettes, and seasonal collections within a single shipment.",
  },
  {
    category: "Wholesale & MOQ",
    question: "What is the MOQ? Is it calculated per style, color, or order?",
    answer:
      "Our standard Private Label / Custom manufacturing MOQ is 500 pieces per style. For white-label stock styles and boutique wholesale, lower per-style MOQs apply and can be split across standard size runs (S–XXL).",
  },
  {
    category: "Wholesale & MOQ",
    question: "What is the MOQ for repeat orders?",
    answer:
      "Repeat orders on previously developed private-label patterns or existing fabric lots qualify for flexible replenishment MOQs depending on mill dye-lot minimums.",
  },
  {
    category: "Wholesale & MOQ",
    question: "Do you accept smaller trial orders?",
    answer:
      "Yes — emerging labels and independent boutiques can request smaller trial packs on ready catalog silhouettes to test customer sell-through before scaling to full 500-piece production runs.",
  },
  {
    category: "Wholesale & MOQ",
    question: "Can I request samples before placing a wholesale order?",
    answer:
      "Yes. Prototype and salesman samples are available. Custom private-label prototypes are developed within 2–3 weeks following brief confirmation.",
  },

  // Pricing & Payment
  {
    category: "Pricing & Payment",
    question: "How do I access your wholesale pricing list?",
    answer:
      "Complete our Wholesale Enquiry form on the Contact page with your company details and target category. Verified retail and brand buyers receive our current FOB/EXW line sheet within 2 business days.",
  },
  {
    category: "Pricing & Payment",
    question: "Are prices quoted on FOB, EXW, or other Incoterm basis?",
    answer:
      "Standard wholesale and private-label quotes are issued on EXW (Ex Works India) or FOB (Free On Board) terms, with CIF/DDP air or sea freight options available on request.",
  },
  {
    category: "Pricing & Payment",
    question: "What methods of payment do you accept?",
    answer:
      "We accept international wire transfers (SWIFT/TT), verified LC at sight for large enterprise orders, as well as domestic bank transfers and major cards/UPI for smaller sample orders.",
  },
  {
    category: "Pricing & Payment",
    question: "Are there additional charges for customisation?",
    answer:
      "Custom woven labels, seed-paper hangtags, custom dye lab dips, or bespoke pattern grading are quoted transparently as line items based on complexity and order volume.",
  },
  {
    category: "Pricing & Payment",
    question: "Do you offer volume-based pricing?",
    answer:
      "Yes. Tiered FOB pricing scales down meaningfully at 250+, 500+, and 1,000+ units per style.",
  },
  {
    category: "Pricing & Payment",
    question: "What are your payment terms?",
    answer:
      "Standard production operates on a 50% deposit upon PO confirmation and 50% balance prior to dispatch after final inspection approval.",
  },
  {
    category: "Pricing & Payment",
    question: "Are wholesale prices subject to change?",
    answer:
      "Confirmed PO prices remain locked. Unconfirmed seasonal quotes may adjust only if raw natural fibre harvests or currency benchmarks shift materially.",
  },
  {
    category: "Pricing & Payment",
    question: "Is there an advance payment requirement?",
    answer:
      "Yes, an advance deposit (typically 50%) initiates raw organic fabric procurement, custom dyeing, and production scheduling.",
  },
  {
    category: "Pricing & Payment",
    question: "Do you offer credit terms?",
    answer:
      "Established long-term retail partners with verified order history or Faire marketplace trade terms may qualify for Net-30/Net-60 credit terms upon approval.",
  },

  // Fabrics & Quality
  {
    category: "Fabrics & Quality",
    question: "What certifications do the fabric and factory hold?",
    answer:
      "Our facility and supply chain align with 8 international standards: ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, ISO 14064-1:2018, SA 8000, SEDEX SMETA (4-Pillar), GOTS, and GRS, plus AZO-free dye compliance.",
  },
  {
    category: "Fabrics & Quality",
    question: "Are your fabrics biodegradable?",
    answer:
      "Yes. Our mono-material plant-based and natural protein textiles (hemp, Kala cotton, recycled cotton, bamboo, eucalyptus, vegan silk, and Himalayan wool) are 100% biodegradable and compostable without shedding microplastics.",
  },
  {
    category: "Fabrics & Quality",
    question: "Are your fabrics tested for harmful substances?",
    answer:
      "Yes. We strictly use AZO-free, low-impact, or vegetable-based dyes aligned with GOTS, OEKO-TEX Standard 100, and EU REACH chemical safety restrictions.",
  },
  {
    category: "Fabrics & Quality",
    question: "What dyeing and printing processes do you use?",
    answer:
      "We utilize natural botanical dyes (indigo, madder root, turmeric, pomegranate), certified low-impact AZO-free reactive dyes, and traditional Indian hand-block printing.",
  },
  {
    category: "Fabrics & Quality",
    question: "Where are your products manufactured?",
    answer:
      "Every garment is proudly crafted in India across our SMETA 4-Pillar audited production facility and regional handloom artisan clusters.",
  },
  {
    category: "Fabrics & Quality",
    question: "Are the garments inspected before dispatch?",
    answer:
      "Yes. Under our ISO 9001 Quality Management System, every batch undergoes incoming fabric GSM/defect inspection, inline stitching checks, and 100% finished measurement & finishing inspection prior to packing.",
  },
  {
    category: "Fabrics & Quality",
    question: "Can buyers request a third-party inspection?",
    answer:
      "Yes. Buyers are welcome to appoint independent third-party inspection agencies (such as SGS, Intertek, or Bureau Veritas) prior to shipment.",
  },

  // Shipping & Customs
  {
    category: "Shipping & Customs",
    question: "How long does it take to process a wholesale order?",
    answer:
      "In-stock wholesale orders dispatch within 3–7 business days. Made-to-order and private-label production runs complete within 4–8 weeks after sample sign-off.",
  },
  {
    category: "Shipping & Customs",
    question: "What is the lead production time?",
    answer:
      "Sampling takes 2–3 weeks; bulk manufacturing takes 4–8 weeks depending on fabric weaving (handloom vs mill) and surface embellishment complexity.",
  },
  {
    category: "Shipping & Customs",
    question: "Do you ship internationally and which countries do you ship to?",
    answer:
      "Yes — we ship worldwide across the EU, UK, USA, Canada, Australia, UAE, Japan, and domestic India via air express (DHL/FedEx) or consolidated air/sea freight.",
  },
  {
    category: "Shipping & Customs",
    question: "What shipping methods are available?",
    answer:
      "Express door-to-door air courier (8–15 working days globally), air cargo, and sea freight LCL/FCL for bulk wholesale containers.",
  },
  {
    category: "Shipping & Customs",
    question: "Can buyers arrange their own freight forwarder?",
    answer:
      "Yes. Under EXW or FOB terms, buyers frequently nominate their preferred logistics partner or freight forwarder.",
  },
  {
    category: "Shipping & Customs",
    question: "Who is responsible for customs clearance?",
    answer:
      "Destination import customs clearance, duties, and local VAT/GST are the responsibility of the buyer/importer of record unless DDP terms are specifically contracted.",
  },
  {
    category: "Shipping & Customs",
    question: "Can you provide commercial invoices and packing lists?",
    answer:
      "Yes — every export shipment includes complete commercial invoices, itemized packing lists, HS codes, Certificate of Origin, and applicable textile compliance declarations.",
  },
  {
    category: "Shipping & Customs",
    question: "How are shipping charges calculated?",
    answer:
      "Shipping is calculated accurately by volumetric/actual carton weight, destination zone, and selected courier or freight service, and shared prior to dispatch.",
  },

  // Orders, Returns & Media
  {
    category: "Orders, Returns & Media",
    question: "Can a wholesale order be cancelled after confirmation?",
    answer:
      "Confirmed wholesale orders cannot be cancelled once raw materials have been procured or cutting has begun. Retail/unprocessed orders may be cancelled within 24 hours prior to dispatch.",
  },
  {
    category: "Orders, Returns & Media",
    question: "Can I modify an order after placing it?",
    answer:
      "Minor size or assortment adjustments may be accommodated within 48 hours of PO placement before fabric cutting commences.",
  },
  {
    category: "Orders, Returns & Media",
    question: "Can I return unsold stock?",
    answer:
      "To prevent overproduction and reverse-logistics emissions, we do not accept consignment returns on unsold stock. Defective or damaged items are replaced or credited immediately upon inspection.",
  },
  {
    category: "Orders, Returns & Media",
    question: "Can I reorder previously purchased stock?",
    answer:
      "Yes — because our silhouettes are timeless rather than trend-driven, most core catalog styles remain available for year-round replenishment.",
  },
  {
    category: "Orders, Returns & Media",
    question: "Can I use greatergood product photography on my website?",
    answer:
      "Authorized stockists receive access to our high-resolution studio & campaign lookbook imagery solely to promote genuine greatergood eco merchandise.",
  },
  {
    category: "Orders, Returns & Media",
    question: "Who do I contact for repeat or first orders?",
    answer:
      "Reach our wholesale desk directly at hello@greatergoodeco.com or submit a structured brief via our Contact Us page.",
  },
  {
    category: "Orders, Returns & Media",
    question: "Do you offer sustainable gift cards or individual size exchanges?",
    answer:
      "Yes — our gift cards carry 6-month validity, and individual retail orders qualify for exact-design size exchanges or transferable credit notes (+10% courtesy credit).",
  },
];
