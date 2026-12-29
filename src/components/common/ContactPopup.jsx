import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { contactData } from "@/data/contact";
import { homeBanner, homeContactPopup as copy } from "@/data/home";
import { siteConfig } from "@/data/site";
import { validateContact } from "@/lib/formValidation";

const STORAGE_KEY = "gg_contact_popup_hide_until";
const DAY = 24 * 60 * 60 * 1000;
const emptyForm = { name: "", email: "", phone: "", subject: "Wholesale", message: "", website: "" };

function hideFor(days) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now() + days * DAY));
  } catch {
    // Storage can be blocked; the popup still works.
  }
}

function isHidden() {
  try {
    return Number(window.localStorage.getItem(STORAGE_KEY)) > Date.now();
  } catch {
    return false;
  }
}

export function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  // Opens once: after a delay or after scrolling. Add ?popup=1 to the URL to test.
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).has("popup");
    if (!forced && isHidden()) return undefined;

    let timer;
    let done = false;
    const show = () => {
      if (done) return;
      // Never interrupt someone who is typing or already in another panel.
      const busy =
        document.activeElement?.matches("input, textarea, select") ||
        // Only panels that are really on screen count; hidden ones must not block it.
        [...document.querySelectorAll('[role="dialog"], .gg-mobile-drawer')].some(
          (panel) => panel.getClientRects().length > 0 && getComputedStyle(panel).visibility !== "hidden",
        );
      if (busy) {
        timer = window.setTimeout(show, 5000);
        return;
      }
      done = true;
      setOpen(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > copy.scrollRatio) show();
    };

    timer = window.setTimeout(show, forced ? 300 : copy.delayMs);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      done = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const onOpenChange = (next) => {
    setOpen(next);
    if (!next) hideFor(status === "success" ? 90 : 7);
  };

  const update = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status !== "sending") setStatus("idle");
  };

  const summary = [
    `Enquiry: ${values.subject}`,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Mobile: ${values.phone}` : null,
    "",
    values.message,
  ]
    .filter((line) => typeof line === "string")
    .join("\n");

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(summary)}`;
  const mailHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    `${values.subject} enquiry from ${values.name}`,
  )}&body=${encodeURIComponent(summary)}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const found = validateContact({
      name: values.name,
      email: values.email,
      company: "",
      phone: values.phone,
      service: values.subject,
      details: values.message,
    });
    // A short popup enquiry is fine, so the contact page's 20-character rule is not used here.
    delete found.details;
    if (values.message.trim().length < 3) found.message = "Please write your enquiry.";
    setErrors(found);
    if (Object.keys(found).length > 0 || values.website) return;

    // No form server is set up: hand the enquiry to WhatsApp, already typed.
    if (!siteConfig.contactEndpoint) {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      setStatus("handoff");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          enquiryType: values.subject,
          name: values.name,
          email: values.email,
          phone: values.phone,
          details: values.message,
          source: "greatergoodeco-home-popup",
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("success");
      hideFor(90);
    } catch {
      setStatus("error");
    }
  };

  const field = (name, label, props = {}) => (
    <div className="gg-pop-field">
      <label htmlFor={`gg-pop-${name}`} className="sr-only">
        {label}
      </label>
      {props.rows ? (
        <textarea id={`gg-pop-${name}`} placeholder={label} value={values[name]} onChange={update(name)}
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `gg-pop-${name}-err` : undefined} {...props} />
      ) : (
        <input id={`gg-pop-${name}`} placeholder={label} value={values[name]} onChange={update(name)}
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `gg-pop-${name}-err` : undefined} {...props} />
      )}
      {errors[name] ? (
        <p id={`gg-pop-${name}-err`} className="gg-pop-error">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="gg-pop-overlay"
          style={{ "--gg-pop-photo": `url("${homeBanner.desktopImage}")` }}
        />
        <Dialog.Content
          className="gg-pop-card"
          onInteractOutside={(event) => {
            // A stray click must not throw away what the visitor has typed.
            const typed = values.name || values.email || values.phone || values.message;
            if (typed && status !== "success") event.preventDefault();
          }}
          onOpenAutoFocus={(event) => {
            // Focus the card, so phones do not open the keyboard immediately.
            event.preventDefault();
            event.currentTarget.focus();
          }}
        >
          <div className="gg-pop-top">
            <span>{siteConfig.legalName}</span>
            <Dialog.Close className="gg-pop-close" aria-label="Close contact popup">
              <X size={18} aria-hidden="true" />
            </Dialog.Close>
          </div>

          <Dialog.Title className="gg-pop-title">{copy.title}</Dialog.Title>
          <Dialog.Description className="gg-pop-lead">{copy.lead}</Dialog.Description>

          {status === "success" ? (
            <p className="gg-pop-success" role="status">
              {copy.success}
            </p>
          ) : (
            <form noValidate onSubmit={handleSubmit}>
              {field("name", "Name *", { type: "text", autoComplete: "name" })}
              <div className="gg-pop-row">
                {field("email", "Email *", { type: "email", autoComplete: "email" })}
                {field("phone", "Mobile number", { type: "tel", autoComplete: "tel" })}
              </div>
              <div className="gg-pop-field">
                <label htmlFor="gg-pop-subject" className="sr-only">
                  Subject
                </label>
                <select id="gg-pop-subject" value={values.subject} onChange={update("subject")}>
                  {contactData.enquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              {field("message", "Your enquiry *", { rows: 3, maxLength: 3000 })}

              {/* Honeypot for bots */}
              <input type="text" name="website" className="gg-pop-trap" tabIndex={-1} autoComplete="off"
                aria-hidden="true" value={values.website} onChange={update("website")} />

              {status === "handoff" || status === "error" ? (
                <div className="gg-pop-fallback" role="alert">
                  <p>
                    {status === "handoff"
                      ? "Press send in WhatsApp to deliver your message. WhatsApp did not open?"
                      : "Your message has not been sent. Send it directly:"}
                  </p>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    Open WhatsApp
                  </a>
                  <a href={mailHref}>Send by email</a>
                </div>
              ) : null}

              <button type="submit" className="gg-pop-submit" disabled={status === "sending"}>
                {status === "sending"
                  ? "Sending..."
                  : siteConfig.contactEndpoint
                    ? copy.button
                    : "Send on WhatsApp"}
              </button>
            </form>
          )}

          <p className="gg-pop-foot">
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default ContactPopup;