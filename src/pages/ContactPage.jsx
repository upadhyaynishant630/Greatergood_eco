import { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";

import { contactData } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { useInquiryBag } from "@/components/context/InquiryBagContext";
import { validateContact } from "@/lib/formValidation";

const emptyForm = {
  enquiryType: "Wholesale",
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  websiteUrl: "",
  businessType: "",
  productCategory: "",
  estimatedQuantity: "",
  details: "",
  referralSource: "",
  website: "", // honeypot
};

/**
 * Contact Page matching contact us + faq/contact us.docx & postcard inspiration:
 * - Postcard split editorial frame (contact us/image2.jpg)
 * - Exact sections: Enquiry Type, Your Details, Business Info, Wholesale Requirements
 * - Automatically attaches shortlisted Sample Bag items
 * - Posts strictly to VITE_CONTACT_ENDPOINT; shows clear feedback if unconfigured (AGENTS.md)
 */
export function ContactPage() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const { items: bagItems } = useInquiryBag();

  const update = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
    if (status === "error" || status === "unconfigured") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validateContact({
      name: values.name,
      email: values.email,
      company: values.company,
      phone: values.phone,
      service: values.enquiryType,
      details: values.details,
    });

    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (values.website) return;

    if (!siteConfig.contactEndpoint) {
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...values,
          website: undefined,
          shortlistedSamples: bagItems.map((b) => ({
            sku: b.sku,
            name: b.name,
            size: b.size,
            color: b.color,
            qty: b.qty,
          })),
          source: "greatergoodeco-web",
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setValues(emptyForm);
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero" style={{ paddingBottom: "2.5rem" }}>
        <div className="gg-container">
          <span className="gg-eyebrow">{contactData.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {contactData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "58ch",
              margin: "0.9rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {contactData.lead}
          </p>
        </div>
      </section>

      <section className="gg-section" style={{ paddingTop: "2.5rem" }}>
        <div className="gg-container">
          <div className="gg-contact-postcard">
            <div className="gg-contact-postcard-inner">
              {/* Left Postcard Column */}
              <div className="gg-contact-divider-col">
                <div>
                  <span className="gg-eyebrow">Direct Desk</span>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2.15rem",
                      color: "var(--gg-garden)",
                      marginTop: "0.45rem",
                    }}
                  >
                    Tell Us About Your Vision.
                  </h2>
                  <p
                    className="gg-serif-body"
                    style={{
                      fontStyle: "italic",
                      color: "var(--gg-tomato)",
                      marginTop: "0.75rem",
                      fontSize: "1.35rem",
                    }}
                  >
                    Let&apos;s bring conscious plant-based craft to your wardrobe or brand.
                  </p>

                  <div
                    style={{
                      marginTop: "1.75rem",
                      paddingBlock: "1.25rem",
                      borderTop: "1px solid var(--gg-border)",
                      borderBottom: "1px solid var(--gg-border)",
                      display: "grid",
                      gap: "0.6rem",
                    }}
                  >
                    <a
                      href={`mailto:${contactData.email}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.55rem",
                        color: "var(--gg-garden)",
                        fontWeight: 700,
                        textDecoration: "none",
                      }}
                    >
                      <Mail size={16} style={{ color: "var(--gg-tomato)" }} />
                      {contactData.email}
                    </a>
                    <span style={{ fontSize: "0.86rem", color: "var(--gg-muted)" }}>
                      {contactData.location}
                    </span>
                    <span style={{ fontSize: "0.82rem", color: "var(--gg-muted)" }}>
                      {contactData.responseSla}
                    </span>
                  </div>

                  {bagItems.length > 0 && (
                    <div
                      style={{
                        marginTop: "1.25rem",
                        padding: "1rem",
                        background: "var(--gg-cream)",
                        border: "1px solid var(--gg-border-strong)",
                      }}
                    >
                      <strong
                        style={{
                          fontSize: "0.72rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "var(--gg-tomato)",
                        }}
                      >
                        Attached Sample Bag ({bagItems.length} styles)
                      </strong>
                      <ul
                        style={{
                          marginTop: "0.5rem",
                          paddingLeft: "1rem",
                          fontSize: "0.84rem",
                          color: "var(--gg-garden)",
                        }}
                      >
                        {bagItems.map((b) => (
                          <li key={b.key}>
                            {b.name} ({b.size}, {b.color}) × {b.qty}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <span className="gg-eyebrow">Follow Us</span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.75rem" }}>
                    {siteConfig.social.map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gg-filter-pill"
                        style={{ textDecoration: "none" }}
                      >
                        {soc.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Postcard Form Column (contact us.docx fields) */}
              <div>
                {status === "success" ? (
                  <div
                    role="status"
                    style={{
                      padding: "2.5rem",
                      background: "var(--gg-cream)",
                      border: "1px solid var(--gg-garden)",
                      textAlign: "center",
                    }}
                  >
                    <CheckCircle2
                      size={38}
                      style={{ color: "var(--gg-garden)", margin: "0 auto" }}
                    />
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.8rem",
                        marginTop: "0.9rem",
                        color: "var(--gg-garden)",
                      }}
                    >
                      Enquiry Received
                    </h3>
                    <p className="gg-serif-body" style={{ color: "var(--gg-muted)", marginTop: "0.5rem" }}>
                      Thank you for writing to greatergood eco. Our wholesale &amp;
                      production team will reply within 2 business days.
                    </p>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleSubmit}>
                    {/* 1. What is your enquiry about */}
                    <div>
                      <span className="gg-field-label">What is your enquiry about? *</span>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "0.5rem" }}>
                        {contactData.enquiryTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            className="gg-filter-pill"
                            data-active={values.enquiryType === type ? "true" : "false"}
                            onClick={() =>
                              setValues((v) => ({ ...v, enquiryType: type }))
                            }
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 2. Your Details */}
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        color: "var(--gg-garden)",
                        marginTop: "1.75rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Your Details
                    </h3>
                    <div className="gg-contact-form-grid">
                      <div>
                        <label htmlFor="c-name" className="gg-field-label">
                          Full Name *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          value={values.name}
                          onChange={update("name")}
                          placeholder="Your full name"
                          className="gg-field-line"
                        />
                        {errors.name && (
                          <p style={{ color: "var(--gg-tomato)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="c-email" className="gg-field-label">
                          Email Address *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={values.email}
                          onChange={update("email")}
                          placeholder="you@brand.com"
                          className="gg-field-line"
                        />
                        {errors.email && (
                          <p style={{ color: "var(--gg-tomato)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="c-phone" className="gg-field-label">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={values.phone}
                          onChange={update("phone")}
                          placeholder="+91 / International"
                          className="gg-field-line"
                        />
                        {errors.phone && (
                          <p style={{ color: "var(--gg-tomato)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="c-company" className="gg-field-label">
                          Company Name
                        </label>
                        <input
                          id="c-company"
                          type="text"
                          value={values.company}
                          onChange={update("company")}
                          placeholder="Brand or boutique name"
                          className="gg-field-line"
                        />
                      </div>

                      <div>
                        <label htmlFor="c-country" className="gg-field-label">
                          Country
                        </label>
                        <input
                          id="c-country"
                          type="text"
                          value={values.country}
                          onChange={update("country")}
                          placeholder="e.g. India, UK, Germany, USA"
                          className="gg-field-line"
                        />
                      </div>

                      <div>
                        <label htmlFor="c-website" className="gg-field-label">
                          Website / Instagram
                        </label>
                        <input
                          id="c-website"
                          type="url"
                          value={values.websiteUrl}
                          onChange={update("websiteUrl")}
                          placeholder="https://yourbrand.com"
                          className="gg-field-line"
                        />
                      </div>
                    </div>

                    {/* 3. Wholesale Requirements */}
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        color: "var(--gg-garden)",
                        marginTop: "1.75rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Wholesale &amp; Manufacturing Requirements
                    </h3>
                    <div className="gg-contact-form-grid">
                      <div>
                        <label htmlFor="c-btype" className="gg-field-label">
                          Business Type
                        </label>
                        <select
                          id="c-btype"
                          value={values.businessType}
                          onChange={update("businessType")}
                          className="gg-field-line"
                        >
                          <option value="">Select business type</option>
                          {contactData.businessTypes.map((bt) => (
                            <option key={bt} value={bt}>
                              {bt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="c-cat" className="gg-field-label">
                          Interested Product Category
                        </label>
                        <select
                          id="c-cat"
                          value={values.productCategory}
                          onChange={update("productCategory")}
                          className="gg-field-line"
                        >
                          <option value="">Select category</option>
                          {contactData.productCategories.map((pc) => (
                            <option key={pc} value={pc}>
                              {pc}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="c-qty" className="gg-field-label">
                          Estimated Order Quantity
                        </label>
                        <select
                          id="c-qty"
                          value={values.estimatedQuantity}
                          onChange={update("estimatedQuantity")}
                          className="gg-field-line"
                        >
                          <option value="">Select estimated volume</option>
                          {contactData.orderQuantities.map((q) => (
                            <option key={q} value={q}>
                              {q}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="c-ref" className="gg-field-label">
                          How Did You Hear About Us?
                        </label>
                        <select
                          id="c-ref"
                          value={values.referralSource}
                          onChange={update("referralSource")}
                          className="gg-field-line"
                        >
                          <option value="">Select source</option>
                          {contactData.referralSources.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div style={{ marginTop: "1.25rem" }}>
                      <label htmlFor="c-details" className="gg-field-label">
                        Tell Us More About Your Company &amp; Requirements *
                      </label>
                      <textarea
                        id="c-details"
                        rows={4}
                        value={values.details}
                        onChange={update("details")}
                        placeholder="Share preferred fabrics (hemp, vegan silk, Kala cotton), target launch date, or customisation needs..."
                        className="gg-field-line"
                        style={{ resize: "vertical" }}
                      />
                      {errors.details && (
                        <p style={{ color: "var(--gg-tomato)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                          {errors.details}
                        </p>
                      )}
                    </div>

                    {/* Honeypot */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={update("website")}
                      style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
                      aria-hidden="true"
                    />

                    {status === "unconfigured" && (
                      <div
                        role="alert"
                        style={{
                          marginTop: "1.25rem",
                          padding: "0.95rem 1.1rem",
                          background: "var(--gg-tomato-soft)",
                          border: "1px solid var(--gg-tomato)",
                          display: "flex",
                          gap: "0.6rem",
                          alignItems: "flex-start",
                          fontSize: "0.86rem",
                        }}
                      >
                        <AlertCircle size={18} style={{ color: "var(--gg-tomato)", flexShrink: 0 }} />
                        <span>
                          No live form endpoint (<code>VITE_CONTACT_ENDPOINT</code>) is
                          configured yet, so nothing was transmitted. Please email{" "}
                          <a href={`mailto:${contactData.email}`} style={{ fontWeight: 700 }}>
                            {contactData.email}
                          </a>{" "}
                          directly with your enquiry.
                        </span>
                      </div>
                    )}

                    {status === "error" && (
                      <div
                        role="alert"
                        style={{
                          marginTop: "1.25rem",
                          padding: "0.95rem 1.1rem",
                          background: "var(--gg-tomato-soft)",
                          border: "1px solid var(--gg-tomato)",
                          fontSize: "0.86rem",
                        }}
                      >
                        Could not deliver your enquiry right now. Please retry or email{" "}
                        <a href={`mailto:${contactData.email}`}>{contactData.email}</a>.
                      </div>
                    )}

                    <div style={{ marginTop: "1.5rem" }}>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="gg-btn gg-btn-primary gg-btn-pill"
                        style={{ minWidth: "220px" }}
                      >
                        <Send size={14} />{" "}
                        {status === "sending" ? "Sending..." : "Send Postcard Enquiry"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
