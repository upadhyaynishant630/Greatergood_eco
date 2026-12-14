/**
 * Contact Us Page Schema — Exact fields specified in contact us + faq/contact us.docx:
 * - Enquiry Type: Customer Support, Wholesale, Private Label / Manufacturing, Partnership / Collaboration, General
 * - Your Details: Full Name, Email, Phone
 * - Business Information: Company Name, Country, Website
 * - Wholesale Requirements: Business Type, Interested Product Category, Estimated Order Quantity, Requirements, Referral Source
 */

export const contactData = {
  eyebrow: "Get In Touch",
  title: "Wholesale, Private Label & Conscious Enquiries",
  lead: "For wholesale inquiries, white-label manufacturing briefs, partnerships, or general information, send us a postcard note below or email us directly.",
  email: "hello@greatergoodeco.com",
  responseSla: "We respond to all B2B & retail enquiries within 2 business days.",
  location: "Ethical Manufacturing House • India (Shipping Worldwide)",
  enquiryTypes: [
    "Wholesale",
    "Private Label / Manufacturing",
    "Partnership / Collaboration",
    "Customer Support",
    "General",
  ],
  businessTypes: [
    "Independent Boutique",
    "Sustainable Fashion Brand",
    "Online Marketplace / E-Commerce",
    "Department Store / Multi-Brand Retailer",
    "Hospitality / Lifestyle Brand",
    "Individual / Other",
  ],
  productCategories: [
    "Dresses",
    "Tunics & Shirts",
    "Bottoms (Trousers & Skirts)",
    "Co-ord Sets",
    "Jackets & Blazers",
    "Full Multi-Category Collection",
    "Custom Private Label Line",
  ],
  orderQuantities: [
    "Sample / Trial Pack (10–50 pcs)",
    "Boutique Wholesale (50–250 pcs)",
    "Standard Private Label (500 pcs / style)",
    "Enterprise / Scale (1,000+ pcs)",
  ],
  referralSources: [
    "Google Search",
    "Instagram",
    "Faire / Wolf & Badger / Marketplace",
    "LinkedIn",
    "Trade Referral / Word of Mouth",
    "Other",
  ],
};
