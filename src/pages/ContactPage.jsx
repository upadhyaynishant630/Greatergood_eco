import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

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
  website: "", // Honeypot field.
};

export function ContactPage() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const { items: bagItems } = useInquiryBag();

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (status === "error" || status === "unconfigured") {
      setStatus("idle");
    }
  };

  const fieldError = (field) =>
    errors[field] ? (
      <p className="gg-contact-error" id={`c-${field}-error`} role="alert">
        {errors[field]}
      </p>
    ) : null;

  const handleSubmit = async (event) => {
    event.preventDefault();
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
    if (values.website.trim()) return;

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
          shortlistedSamples: bagItems.map((item) => ({
            sku: item.sku,
            name: item.name,
            size: item.size,
            color: item.color,
            qty: item.qty,
          })),
          source: "greatergoodeco-web",
        }),
      });

      if (!response.ok) {
        throw new Error(`Contact request failed with status ${response.status}`);
      }

      setValues({ ...emptyForm });
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="gg-paper-texture gg-contact-page">
      <section className="gg-contact-stage" aria-label="Contact Greatergood Eco">
        <div className="gg-contact-frame">
          <header className="gg-contact-hero">
            <img
              src={contactData.heroImage}
              alt={contactData.heroImageAlt}
              loading="eager"
              fetchPriority="high"
            />
            <div className="gg-contact-hero-content">
              <span className="gg-contact-hero-kicker">
                {contactData.heroKicker}
              </span>
              <h1>{contactData.heroTitle}</h1>
              <p>{contactData.heroSubtitle}</p>
            </div>
          </header>

          <div className="gg-contact-paper">
            <div className="gg-contact-grid">
              <aside
                className="gg-contact-info"
                aria-labelledby="contact-info-heading"
              >
                <div>
                  <span className="gg-contact-eyebrow">Direct desk</span>
                  <h2 id="contact-info-heading">{contactData.infoTitle}</h2>
                  <p className="gg-contact-info-copy">{contactData.lead}</p>

                  <div className="gg-contact-details">
                    <a href={`mailto:${contactData.email}`}>
                      <Mail size={16} aria-hidden="true" />
                      <span>{contactData.email}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <p>
                      <MapPin size={16} aria-hidden="true" />
                      <span>{contactData.location}</span>
                    </p>
                    <p className="gg-contact-response">
                      {contactData.responseSla}
                    </p>
                  </div>

                  {bagItems.length > 0 && (
                    <div className="gg-contact-sample-bag">
                      <span className="gg-contact-sample-label">
                        Attached Sample Bag · {bagItems.length}{" "}
                        {bagItems.length === 1 ? "style" : "styles"}
                      </span>
                      <ul>
                        {bagItems.map((item) => (
                          <li key={item.key}>
                            {item.name} ({item.size}, {item.color}) × {item.qty}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="gg-contact-social-block">
                  <span className="gg-contact-eyebrow">Follow along</span>
                  <div className="gg-contact-socials">
                    {siteConfig.social.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                      >
                        {social.label}
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </aside>

              <section
                className="gg-contact-form-column"
                aria-labelledby="contact-form-heading"
              >
                <div className="gg-contact-form-heading">
                  <span className="gg-contact-eyebrow">Write us a note</span>
                  <h2 id="contact-form-heading">{contactData.formTitle}</h2>
                  <p>{contactData.formLead}</p>
                </div>

                {status === "success" ? (
                  <div
                    className="gg-contact-state gg-contact-state--success"
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle2 size={38} aria-hidden="true" />
                    <h3>Enquiry received</h3>
                    <p>
                      Thank you for writing to greatergood eco. Our wholesale and
                      production team will reply within 2 business days.
                    </p>
                  </div>
                ) : (
                  <form
                    className="gg-contact-form"
                    noValidate
                    onSubmit={handleSubmit}
                  >
                    <fieldset className="gg-contact-enquiry">
                      <legend className="gg-contact-label">
                        What is your enquiry about? <span aria-hidden="true">*</span>
                      </legend>
                      <div className="gg-contact-choices">
                        {contactData.enquiryTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            className="gg-contact-choice"
                            data-active={values.enquiryType === type ? "true" : "false"}
                            aria-pressed={values.enquiryType === type}
                            onClick={() => {
                              setValues((current) => ({
                                ...current,
                                enquiryType: type,
                              }));
                              if (errors.service) {
                                setErrors((current) => ({
                                  ...current,
                                  service: undefined,
                                }));
                              }
                            }}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                      {fieldError("service")}
                    </fieldset>

                    <div className="gg-contact-form-section">
                      <h3>Your details</h3>
                      <div className="gg-contact-field-grid">
                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-name">
                            Full name <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="c-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={values.name}
                            onChange={update("name")}
                            placeholder="Your full name"
                            className="gg-contact-control"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "c-name-error" : undefined}
                            required
                          />
                          {fieldError("name")}
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-email">
                            Email address <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="c-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={update("email")}
                            placeholder="you@brand.com"
                            className="gg-contact-control"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "c-email-error" : undefined}
                            required
                          />
                          {fieldError("email")}
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-phone">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="c-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            value={values.phone}
                            onChange={update("phone")}
                            placeholder="+91 / International"
                            className="gg-contact-control"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "c-phone-error" : undefined}
                          />
                          {fieldError("phone")}
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-company">
                            Company name
                          </label>
                          <input
                            id="c-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            value={values.company}
                            onChange={update("company")}
                            placeholder="Brand or boutique name"
                            className="gg-contact-control"
                            aria-invalid={Boolean(errors.company)}
                            aria-describedby={errors.company ? "c-company-error" : undefined}
                          />
                          {fieldError("company")}
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-country">
                            Country
                          </label>
                          <input
                            id="c-country"
                            name="country"
                            type="text"
                            autoComplete="country-name"
                            value={values.country}
                            onChange={update("country")}
                            placeholder="e.g. India, UK, Germany, USA"
                            className="gg-contact-control"
                          />
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-website">
                            Website / Instagram
                          </label>
                          <input
                            id="c-website"
                            name="websiteUrl"
                            type="url"
                            value={values.websiteUrl}
                            onChange={update("websiteUrl")}
                            placeholder="https://yourbrand.com"
                            className="gg-contact-control"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="gg-contact-form-section">
                      <h3>Wholesale &amp; manufacturing requirements</h3>
                      <div className="gg-contact-field-grid">
                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-btype">
                            Business type
                          </label>
                          <select
                            id="c-btype"
                            name="businessType"
                            value={values.businessType}
                            onChange={update("businessType")}
                            className="gg-contact-control"
                          >
                            <option value="">Select business type</option>
                            {contactData.businessTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-cat">
                            Interested product category
                          </label>
                          <select
                            id="c-cat"
                            name="productCategory"
                            value={values.productCategory}
                            onChange={update("productCategory")}
                            className="gg-contact-control"
                          >
                            <option value="">Select category</option>
                            {contactData.productCategories.map((category) => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-qty">
                            Estimated order quantity
                          </label>
                          <select
                            id="c-qty"
                            name="estimatedQuantity"
                            value={values.estimatedQuantity}
                            onChange={update("estimatedQuantity")}
                            className="gg-contact-control"
                          >
                            <option value="">Select estimated volume</option>
                            {contactData.orderQuantities.map((quantity) => (
                              <option key={quantity} value={quantity}>
                                {quantity}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="gg-contact-field">
                          <label className="gg-contact-label" htmlFor="c-ref">
                            How did you hear about us?
                          </label>
                          <select
                            id="c-ref"
                            name="referralSource"
                            value={values.referralSource}
                            onChange={update("referralSource")}
                            className="gg-contact-control"
                          >
                            <option value="">Select source</option>
                            {contactData.referralSources.map((source) => (
                              <option key={source} value={source}>
                                {source}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="gg-contact-field gg-contact-message-field">
                      <label className="gg-contact-label" htmlFor="c-details">
                        Tell us more about your company &amp; requirements{" "}
                        <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="c-details"
                        name="details"
                        rows={4}
                        value={values.details}
                        onChange={update("details")}
                        placeholder="Share preferred fabrics (hemp, vegan silk, Kala cotton), target launch date, or customisation needs..."
                        className="gg-contact-control"
                        aria-invalid={Boolean(errors.details)}
                        aria-describedby={errors.details ? "c-details-error" : undefined}
                        required
                      />
                      {fieldError("details")}
                    </div>

                    <div className="gg-contact-honeypot" aria-hidden="true">
                      <label htmlFor="c-website-trap">Leave this field empty</label>
                      <input
                        id="c-website-trap"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={update("website")}
                      />
                    </div>

                    {status === "unconfigured" && (
                      <div className="gg-contact-state gg-contact-state--alert" role="alert">
                        <AlertCircle size={18} aria-hidden="true" />
                        <p>
                          The contact form is not connected to a submission endpoint yet,
                          so your enquiry has not been sent. Please email{" "}
                          <a href={`mailto:${contactData.email}`}>
                            {contactData.email}
                          </a>{" "}
                          directly.
                        </p>
                      </div>
                    )}

                    {status === "error" && (
                      <div className="gg-contact-state gg-contact-state--alert" role="alert">
                        <AlertCircle size={18} aria-hidden="true" />
                        <p>
                          We couldn’t deliver your enquiry right now. Please try again
                          or email{" "}
                          <a href={`mailto:${contactData.email}`}>
                            {contactData.email}
                          </a>.
                        </p>
                      </div>
                    )}

                    <div className="gg-contact-submit-row">
                      <button
                        type="submit"
                        className="gg-contact-submit"
                        disabled={status === "sending"}
                      >
                        <span>
                          {status === "sending" ? "Sending your note..." : "Send enquiry"}
                        </span>
                        <Send size={15} aria-hidden="true" />
                      </button>
                      <span className="gg-contact-submit-note">
                        We’ll only use your details to respond to your enquiry.
                      </span>
                    </div>
                  </form>
                )}
              </section>
            </div>

            <div className="gg-contact-signoff">
              <span>MADE WITH PURPOSE</span>
              <span className="gg-contact-signoff-mark" aria-hidden="true">
                ✳
              </span>
              <span>THOUGHTFULLY CRAFTED IN INDIA</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
