/**
 * Factory Certifications & Audit Frameworks from sustainability/certifications.docx.
 * Each certificate renders its own dedicated subpage (/certifications/:slug).
 */

export const certificationsOverview = {
  eyebrow: "Audited Accountability",
  title: "What Our Certifications Mean — And Why They Matter",
  lead: "The eight standards and audit frameworks displayed for our factory certification cover four essential pillars of responsible garment manufacturing — independently verified, never self-declared.",
  pillars: [
    {
      title: "Quality Management",
      summary: "Ensuring consistent raw material inspection, sizing accuracy, and finished garment quality across bulk runs.",
      standards: ["ISO 9001:2015"],
    },
    {
      title: "Environmental Management",
      summary: "Managing water consumption, chemical inputs, energy, wastewater, textile waste, and organizational GHG emissions.",
      standards: ["ISO 14001:2015", "ISO 14064-1:2018"],
    },
    {
      title: "Worker Health, Safety & Social Responsibility",
      summary: "Protecting employees, enforcing zero child/forced labour, fair wages, safe workstations, and ethical trade governance.",
      standards: ["ISO 45001:2018", "SA 8000", "SEDEX SMETA"],
    },
    {
      title: "Material & Product Sustainability",
      summary: "Verifying organic fibre processing, azo-free chemical bans, and pre/post-consumer recycled supply chain traceability.",
      standards: ["GOTS", "GRS"],
    },
  ],
};

export const certificationsList = [
  {
    slug: "iso-9001",
    code: "ISO 9001:2015",
    name: "Quality Management System (QMS)",
    pillar: "Quality Management",
    shortDesc: "International standard for consistent raw material control, inline production checks, and finished garment inspection.",
    whatItMeans:
      "ISO 9001 establishes an internationally recognised framework for managing quality throughout an organisation. Its purpose is to ensure that a company can consistently deliver products and services that meet customer expectations and applicable requirements. It is particularly relevant to garment manufacturing because clothing production involves several stages where quality can vary: fabric sourcing, cutting, stitching, finishing, measurement, inspection and packaging.",
    covers: [
      {
        heading: "A. Raw Material Quality Control",
        bullets: [
          "Checking incoming fabric for defects, holes, stains and weaving irregularities.",
          "Verifying fabric composition against supplier specifications.",
          "Checking fabric weight (GSM), colour consistency and shrinkage.",
          "Maintaining records of approved fabric suppliers.",
        ],
      },
      {
        heading: "B. Production Quality Control",
        bullets: [
          "Ensuring approved patterns and size specifications are followed.",
          "Monitoring stitching quality, seam strength and garment construction.",
          "Maintaining consistent measurements across sizes.",
          "Establishing quality checkpoints during production.",
        ],
      },
      {
        heading: "C. Finished Garment Inspection",
        bullets: [
          "Checking garments for stitching defects, loose threads and stains.",
          "Verifying measurements against the approved size chart.",
          "Checking colour consistency and finishing.",
          "Conducting final inspections before dispatch.",
        ],
      },
      {
        heading: "D. Documentation & Corrective Action",
        bullets: [
          "Maintaining quality inspection records.",
          "Recording customer complaints and product defects.",
          "Identifying the root cause of recurring problems.",
          "Implementing corrective actions to prevent recurrence.",
        ],
      },
    ],
    factoryExample:
      "Suppose a factory manufactures 1,000 organic cotton dresses. During final inspection, it discovers that 80 dresses have inconsistent measurements. An effective ISO 9001 quality management system requires the factory to investigate why the problem occurred, identify the production stage responsible, correct the issue and introduce measures to prevent recurrence.",
    guarantees:
      "It provides evidence that the organisation has an established quality management system that is independently assessed against the standard.",
    doesNotGuarantee: [
      "Every garment is defect-free.",
      "All fabrics are premium quality.",
      "All materials are sustainable.",
      "The finished products will last a particular number of years.",
    ],
    whyItMatters:
      "It supports consistency in your wholesale orders. Buyers need confidence that the 500th garment will meet the same specifications as the first approved sample.",
  },
  {
    slug: "iso-14001",
    code: "ISO 14001:2015",
    name: "Environmental Management System (EMS)",
    pillar: "Environmental Management",
    shortDesc: "Systematic framework for monitoring and reducing water, energy, chemical pollution, and cutting waste.",
    whatItMeans:
      "ISO 14001 provides a systematic framework for identifying, controlling, monitoring and reducing the environmental impacts of an organisation's activities. For a textile and garment manufacturing facility, this is particularly important because textile production can involve significant water consumption, energy use, chemical processing, wastewater generation and solid waste.",
    covers: [
      {
        heading: "A. Water Management",
        bullets: [
          "Monitoring water consumption in manufacturing and setting reduction targets.",
          "Managing wastewater generated by wet processing.",
          "Ensuring wastewater is handled in accordance with applicable environmental requirements.",
        ],
      },
      {
        heading: "B. Energy Management",
        bullets: [
          "Monitoring electricity and fuel consumption and identifying energy-intensive machinery.",
          "Improving energy efficiency and exploring renewable energy sources.",
        ],
      },
      {
        heading: "C. Chemical & Pollution Management",
        bullets: [
          "Maintaining procedures for chemical storage and handling.",
          "Preventing accidental chemical spills and monitoring emissions.",
          "Managing hazardous waste appropriately.",
        ],
      },
      {
        heading: "D. Waste Management & Legal Compliance",
        bullets: [
          "Segregating textile waste, reducing fabric cutting waste, and managing packaging waste.",
          "Identifying opportunities for recycling and reuse while monitoring regulatory compliance.",
        ],
      },
    ],
    factoryExample:
      "Imagine a factory produces dresses using bamboo and organic cotton fabrics. During production, it generates fabric cutting waste, wastewater from washing, packaging waste, and electricity consumption from sewing and finishing machinery. ISO 14001 requires the factory to identify these impacts, establish management procedures, monitor performance and work towards continuous improvement.",
    guarantees: "It demonstrates that the organisation operates a structured, audited environmental management system.",
    doesNotGuarantee: [
      "The factory is zero-waste.",
      "The factory uses zero water.",
      "All its electricity comes from renewable sources.",
      "Its products are carbon-neutral or have zero environmental impact.",
    ],
    whyItMatters:
      "It strengthens environmental management credibility, particularly when approaching European and UK buyers who evaluate suppliers on environmental practices and supply-chain responsibility.",
  },
  {
    slug: "iso-45001",
    code: "ISO 45001:2018",
    name: "Occupational Health & Safety Management System",
    pillar: "Worker Health & Safety",
    shortDesc: "Identifies workplace hazards, protects stitching & cutting operators, and ensures emergency readiness.",
    whatItMeans:
      "ISO 45001 establishes a framework for identifying workplace hazards, assessing occupational risks and preventing work-related injuries and illnesses. In garment manufacturing, this is vital because factories involve sewing machinery, electrical equipment, cutting tools, repetitive movements, and heat.",
    covers: [
      {
        heading: "A. Workplace Hazard Identification",
        bullets: [
          "Needle and sewing machine injuries and cutting machine accidents.",
          "Electrical hazards, fire risks, chemical exposure, excessive noise, and poor ventilation.",
          "Ergonomic problems caused by repetitive work.",
        ],
      },
      {
        heading: "B. Personal Protective Equipment (PPE)",
        bullets: [
          "Metal mesh cutting gloves where appropriate and safety footwear.",
          "Masks/respirators, eye protection, and hearing protection where required.",
        ],
      },
      {
        heading: "C. Fire & Emergency Preparedness",
        bullets: [
          "Fire extinguishers, clearly marked emergency exits, and evacuation procedures.",
          "Regular fire drills, worker training, and equipped first-aid stations.",
        ],
      },
      {
        heading: "D. Ergonomics, Incident Investigation & Participation",
        bullets: [
          "Proper workstation lighting, ventilation, and ergonomic seating.",
          "Root-cause investigation of any injury and active worker participation in safety.",
        ],
      },
    ],
    factoryExample:
      "A stitching operator works on a sewing machine for several hours daily. The factory assesses whether the workstation is ergonomically suitable, whether lighting is sufficient, whether needle guards are in place, and whether the worker receives ongoing safety training.",
    guarantees: "It establishes a structured, independently audited occupational health and safety management system.",
    doesNotGuarantee: [
      "That accidents can never happen.",
      "That wages or social compliance criteria are automatically covered (addressed by SA 8000 / SMETA).",
    ],
    whyItMatters:
      "It demonstrates that the manufacturing facility has a structured approach to protecting every artisan and operator on the floor.",
  },
  {
    slug: "iso-14064-1",
    code: "ISO 14064-1:2018",
    name: "Greenhouse Gas Accounting & Reporting",
    pillar: "Environmental Management",
    shortDesc: "Quantifies Scope 1, Scope 2, and Scope 3 organizational greenhouse gas emissions with baseline tracking.",
    whatItMeans:
      "ISO 14064-1 provides a framework for measuring, quantifying, documenting and reporting greenhouse gas (GHG) emissions at an organisational level across the textile supply chain — from raw material cultivation to manufacturing and freight.",
    covers: [
      {
        heading: "Scope 1 — Direct Emissions",
        bullets: [
          "Diesel burned in factory generators and fuel used in company-owned vehicles.",
          "Natural gas used in boilers and refrigerant leakage from equipment.",
        ],
      },
      {
        heading: "Scope 2 — Indirect Energy Emissions",
        bullets: [
          "Purchased grid electricity used to operate sewing machines, lighting, steam and cooling.",
        ],
      },
      {
        heading: "Scope 3 — Value Chain Emissions",
        bullets: [
          "Production of purchased fabrics, raw material cultivation, packaging, freight & waste.",
        ],
      },
      {
        heading: "Carbon Inventory & Verification",
        bullets: [
          "Documented emission sources, activity data, calculation methods, and independent verification.",
        ],
      },
    ],
    factoryExample:
      "Suppose a factory manufactures 50,000 garments annually. It calculates electricity consumed by production machinery, diesel in generators, and fuel in logistics to establish a verified baseline against which future carbon reductions are measured.",
    guarantees: "It establishes rigorous requirements for organisational greenhouse gas quantification and reporting.",
    doesNotGuarantee: [
      "The factory is carbon-neutral or has zero carbon emissions.",
      "All individual garments carry a standalone verified product carbon footprint.",
    ],
    whyItMatters:
      "Provides transparent emissions accounting for global fashion brands preparing for EU CSRD and ESG supply-chain disclosures.",
  },
  {
    slug: "sa-8000",
    code: "SA 8000",
    name: "Social Accountability Standard",
    pillar: "Social Responsibility & Workers Rights",
    shortDesc: "Protects workers' rights, prohibits child & forced labour, and ensures fair wages, rest, and grievance channels.",
    whatItMeans:
      "SA8000 is a leading social accountability standard developed by Social Accountability International (SAI). It goes beyond physical safety to examine employment practices, fair wages, working hours, non-discrimination, freedom of association, and worker welfare.",
    covers: [
      {
        heading: "A. Prevention of Child & Forced Labour",
        bullets: [
          "Strict prohibition of child labour with rigorous age verification.",
          "Employment is freely chosen — zero coercion, bonded labour, or retention of ID documents.",
        ],
      },
      {
        heading: "B. Working Hours, Fair Wages & Benefits",
        bullets: [
          "Working hours comply with applicable laws with proper overtime management and rest periods.",
          "Transparent payment of legally mandated wages and benefits with zero disciplinary wage deductions.",
        ],
      },
      {
        heading: "C. Non-Discrimination & Freedom of Association",
        bullets: [
          "Zero discrimination by gender, race, origin, religion, or disability.",
          "Workers may raise workplace concerns confidentially without fear of retaliation.",
        ],
      },
    ],
    factoryExample:
      "Imagine a factory has 200 stitching operators. SA8000 evaluates whether employees are recruited voluntarily, paid fairly and on time, whether female workers are treated equitably, and whether grievance channels operate continuously — not just prior to an audit.",
    guarantees: "Provides an independently assessed social accountability management system protecting worker dignity.",
    doesNotGuarantee: [
      "That every external raw-material subcontractor is automatically SA8000 certified.",
    ],
    whyItMatters:
      "A brand can use organic cotton while still having poor labour practices. SA8000 verifies the human side of sustainability.",
  },
  {
    slug: "sedex-smeta",
    code: "SEDEX SMETA",
    name: "Ethical Trade Audit (4-Pillar)",
    pillar: "Supply Chain Ethical Audit",
    shortDesc: "Independent 4-pillar site audit evaluating Labour Standards, Health & Safety, Environment, and Business Ethics.",
    whatItMeans:
      "SMETA stands for Sedex Members Ethical Trade Audit. It is an internationally recognised social and environmental audit methodology (not a standalone certification, but a rigorous site audit) evaluating working conditions and ethical business practices.",
    covers: [
      {
        heading: "Pillar 1 — Labour Standards",
        bullets: [
          "Child labour & forced labour checks, fair wages, overtime, non-discrimination, and responsible recruitment.",
        ],
      },
      {
        heading: "Pillar 2 — Health & Safety",
        bullets: [
          "Workplace safety, fire prevention, unobstructed emergency exits, potable water, and machine guards.",
        ],
      },
      {
        heading: "Pillar 3 — Environment",
        bullets: [
          "Water consumption, wastewater management, waste disposal, air emissions, and chemical permits.",
        ],
      },
      {
        heading: "Pillar 4 — Business Ethics",
        bullets: [
          "Anti-bribery & anti-corruption policies, ethical conduct, grievance mechanisms, and land rights.",
        ],
      },
    ],
    comparisonTable: {
      title: "2-Pillar vs 4-Pillar SMETA Audit",
      rows: [
        { feature: "Labour Standards", twoPillar: "Covered", fourPillar: "Covered" },
        { feature: "Health & Safety", twoPillar: "Covered", fourPillar: "Covered" },
        { feature: "Environment", twoPillar: "Basic assessment", fourPillar: "Comprehensive Environment Pillar" },
        { feature: "Business Ethics", twoPillar: "Not included", fourPillar: "Full Business Ethics Pillar" },
      ],
    },
    factoryExample:
      "During a SMETA audit, independent auditors inspect factory records, check wage slips, conduct confidential worker interviews without management present, and issue a Corrective Action Plan (CAP) for continuous improvement.",
    guarantees: "Provides a transparent, independently verified assessment of site practices and non-compliances.",
    doesNotGuarantee: [
      "A permanent pass/fail certificate — it is an ongoing audit & Corrective Action methodology.",
    ],
    whyItMatters:
      "Our facility undergoes the full 4-Pillar SMETA audit, giving international retail & private-label buyers complete supply-chain transparency.",
  },
  {
    slug: "gots",
    code: "GOTS",
    name: "Global Organic Textile Standard",
    pillar: "Organic Textile Processing",
    shortDesc: "Verifies certified organic fibre content (70%–95%+), chemical toxicity bans, wastewater treatment, and seed-to-garment traceability.",
    whatItMeans:
      "GOTS is the world's most recognised international standard for organic textiles. It verifies that textile products meet defined organic fibre, environmental, chemical-processing, social and traceability requirements throughout the certified supply chain — because organic fibre alone does not make a finished garment organic if toxic dyes are used.",
    covers: [
      {
        heading: "A. Organic Fibre Content Grades",
        bullets: [
          "'Organic' label grade: at least 95% certified organic fibres.",
          "'Made with x% organic materials': at least 70% certified organic fibres.",
        ],
      },
      {
        heading: "B. Strict Chemical Management",
        bullets: [
          "Restrictions on hazardous substances, toxic heavy metals, and prohibited finishes.",
          "Only approved low-toxicity dyes, bleaches, and softeners permitted.",
        ],
      },
      {
        heading: "C. Environmental, Wastewater & Social Criteria",
        bullets: [
          "Mandatory wastewater treatment for wet-processing units alongside energy/water targets.",
          "Core ILO labour criteria: no forced/child labour, safe conditions, and fair wages.",
        ],
      },
      {
        heading: "D. Seed-to-Garment Traceability",
        bullets: [
          "Transaction certificates track fibre from Organic Cultivation → Spinning → Weaving → Dyeing → Garment Manufacturing.",
        ],
      },
    ],
    factoryExample:
      "Suppose greatergood manufactures an organic cotton dress. To make a GOTS product claim, the raw fibre, spinning mill, dye house, and garment factory must all maintain valid transaction certificates tracking material flow.",
    guarantees: "Assures that certified GOTS-labelled goods and supply-chain entities meet strict organic, chemical, and social criteria.",
    doesNotGuarantee: [
      "That every non-GOTS artisanal fabric in a factory's broader catalog carries GOTS labelling.",
      "That a garment is automatically 100% vegan (requires verifying buttons/trims/fibres separately).",
    ],
    whyItMatters:
      "Prevents greenwashing with verifiable chain-of-custody documentation from farm to finished garment.",
  },
  {
    slug: "grs",
    code: "GRS",
    name: "Global Recycled Standard",
    pillar: "Recycled Material Traceability",
    shortDesc: "Verifies pre- and post-consumer recycled fibre content (50%+ minimum) alongside environmental and chemical controls.",
    whatItMeans:
      "Developed by Textile Exchange, GRS is a full product standard verifying recycled materials and tracing their movement through the supply chain while enforcing environmental, chemical, and social criteria at processing facilities.",
    covers: [
      {
        heading: "A. Verified Recycled Material Content",
        bullets: [
          "Pre-consumer recycled material: textile cutting scraps & mill waste diverted before reaching consumers.",
          "Post-consumer recycled material: used garments or textiles collected and re-spun into fibre.",
          "Finished GRS-labelled products must contain at least 50% verified recycled content.",
        ],
      },
      {
        heading: "B. Chain of Custody & Environmental Controls",
        bullets: [
          "Tracks material from waste collection → mechanical/chemical recycling → yarn → garment.",
          "Restricts hazardous dyes/chemicals and enforces wastewater treatment and worker safety.",
        ],
      },
    ],
    factoryExample:
      "Suppose a jacket blends 60% recycled cotton/polyester with 40% organic cotton. Only when the recycled input is verified through GRS transaction certificates across every processor can the finished garment carry a GRS claim.",
    guarantees: "Verifies exact recycled content percentage and responsible processing conditions.",
    doesNotGuarantee: [
      "That a recycled synthetic blend is biodegradable or plastic-free (why greatergood prioritizes natural & cellulosic recycled fibres).",
    ],
    whyItMatters:
      "Ensures our Recycled Cotton garments represent genuine diverted textile waste rather than unverified claims.",
  },
];

export function getCertificationBySlug(slug) {
  return certificationsList.find((c) => c.slug === slug);
}
