
import { useEffect, useId, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  // =====================================
  // WHATSAPP CONFIGURATION
  // =====================================

  // Replace with your actual business number.
  // Country code + number, without + or spaces.
  const WHATSAPP_NUMBER = "918104668003";

  const WHATSAPP_MESSAGE =
    "Hello Greatergood Eco team, I would like to enquire about your wholesale and private-label options.";

  const isValidNumber = /^\d{8,15}$/.test(WHATSAPP_NUMBER);

  const whatsappLink = isValidNumber
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        WHATSAPP_MESSAGE
      )}`
    : "";

  // =====================================
  // CLOSE ON ESCAPE KEY
  // =====================================

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  // Do not show until a valid WhatsApp number is configured.
  if (!isValidNumber) return null;

  return (
    <>
      {/* =================================
          INLINE CSS - SAME FILE
      ================================= */}

      <style>{`
        .gg-wa-widget {
          position: fixed;
          right: max(24px, env(safe-area-inset-right));
          bottom: max(24px, env(safe-area-inset-bottom));
          z-index: 9999;

          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;

          font-family: inherit;
        }

        /* FLOATING BUTTON */

        .gg-wa-launcher {
          position: relative;

          display: flex;
          align-items: center;
          gap: 12px;

          min-height: 62px;
          padding: 8px 19px 8px 9px;

          border: 1px solid rgba(255,255,255,.16);
          border-radius: 100px;

          background: var(--gg-garden, #173b32);
          color: var(--gg-cream, #f3efe5);

          box-shadow:
            0 8px 24px rgba(14, 39, 31, .19),
            0 2px 5px rgba(14, 39, 31, .08);

          cursor: pointer;
          text-align: left;

          transition:
            transform .25s ease,
            box-shadow .25s ease,
            background .25s ease;
        }

        .gg-wa-launcher:hover {
          transform: translateY(-4px);

          background: var(--gg-garden-mid, #285347);

          box-shadow:
            0 13px 30px rgba(14, 39, 31, .25);
        }

        .gg-wa-launcher:focus-visible,
        .gg-wa-close:focus-visible,
        .gg-wa-action:focus-visible {
          outline: 3px solid #a9c5a4;
          outline-offset: 4px;
        }

        .gg-wa-icon {
          display: grid;
          place-items: center;

          width: 44px;
          height: 44px;
          flex: 0 0 44px;

          border-radius: 50%;

          background: var(--gg-cream, #f3efe5);
          color: var(--gg-garden, #173b32);
        }

        .gg-wa-copy {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .gg-wa-copy strong {
          font-size: 13px;
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: .01em;
        }

        .gg-wa-copy small {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .14em;
          text-transform: uppercase;
          opacity: .75;
        }

        .gg-wa-status {
          width: 8px;
          height: 8px;
          flex: 0 0 8px;

          border-radius: 50%;
          background: #a9c5a4;

          box-shadow: 0 0 0 4px rgba(169,197,164,.12);
        }

        /* POPUP CARD */

        .gg-wa-card {
          width: min(360px, calc(100vw - 36px));
          overflow: hidden;

          border: 1px solid var(--gg-border-strong, #d8d3c5);
          border-radius: 18px;

          background: var(--gg-cream-soft, #f8f6ef);

          box-shadow:
            0 20px 60px rgba(14,39,31,.19);

          transform-origin: bottom right;

          animation: gg-wa-enter .22s ease both;
        }

        /* HEADER */

        .gg-wa-header {
          display: grid;
          grid-template-columns: 42px minmax(0,1fr) 34px;
          align-items: center;
          gap: 12px;

          padding: 17px;

          background: var(--gg-garden, #173b32);
          color: var(--gg-cream, #f3efe5);
        }

        .gg-wa-header-icon {
          display: grid;
          place-items: center;

          width: 42px;
          height: 42px;

          border: 1px solid rgba(255,255,255,.2);
          border-radius: 50%;

          background: rgba(255,255,255,.09);
        }

        .gg-wa-heading span {
          display: block;
          margin-bottom: 4px;

          color: #e5c2b9;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .16em;
        }

        .gg-wa-heading h3 {
          margin: 0;

          color: var(--gg-cream, #f3efe5);
          font-family: inherit;
          font-size: 19px;
          font-weight: 500;
          line-height: 1.2;
        }

        .gg-wa-close {
          display: grid;
          place-items: center;

          width: 34px;
          height: 34px;

          border: 1px solid rgba(255,255,255,.2);
          border-radius: 50%;

          background: transparent;
          color: white;

          cursor: pointer;

          transition: transform .2s ease, background .2s ease;
        }

        .gg-wa-close:hover {
          transform: rotate(90deg);
          background: rgba(255,255,255,.12);
        }

        /* CONTENT */

        .gg-wa-content {
          padding: 19px;
        }

        .gg-wa-description {
          margin: 0;

          color: var(--gg-muted, #77776c);
          font-size: 13px;
          line-height: 1.7;
        }

        .gg-wa-preview {
          margin-top: 16px;
          padding: 14px;

          border: 1px solid var(--gg-border, #e3dfd3);

          background: var(--gg-cream, #f3efe5);
        }

        .gg-wa-preview-label {
          display: block;
          margin-bottom: 8px;

          color: var(--gg-tomato, #bd705e);

          font-size: 9px;
          font-weight: 700;
          letter-spacing: .14em;
        }

        .gg-wa-preview p {
          margin: 0;

          color: var(--gg-ink, #25352d);

          font-family: var(--font-serif, Georgia, serif);
          font-size: 14px;
          line-height: 1.6;
        }

        /* CTA */

        .gg-wa-action {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          min-height: 49px;
          margin-top: 15px;
          padding: 12px 14px;

          background: var(--gg-garden, #173b32);
          color: var(--gg-cream, #f3efe5);

          font-size: 12px;
          font-weight: 700;
          text-align: center;
          text-decoration: none;

          transition:
            background .2s ease,
            transform .2s ease;
        }

        .gg-wa-action:hover {
          transform: translateY(-2px);
          background: var(--gg-garden-mid, #285347);
        }

        .gg-wa-footnote {
          display: block;
          margin-top: 11px;

          color: var(--gg-muted, #77776c);
          font-size: 10px;
          text-align: center;
        }

        /* ANIMATION */

        @keyframes gg-wa-enter {
          from {
            opacity: 0;
            transform: translateY(10px) scale(.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* MOBILE */

        @media (max-width: 480px) {
          .gg-wa-widget {
            right: max(15px, env(safe-area-inset-right));
            bottom: max(15px, env(safe-area-inset-bottom));
            gap: 12px;
          }

          .gg-wa-launcher {
            width: 60px;
            height: 60px;
            min-height: 60px;

            justify-content: center;
            padding: 0;

            border-radius: 50%;
          }

          .gg-wa-icon {
            width: 46px;
            height: 46px;
            flex-basis: 46px;

            background: transparent;
            color: white;
          }

          .gg-wa-copy {
            display: none;
          }

          

          .gg-wa-card {
            width: min(350px, calc(100vw - 30px));
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .gg-wa-card {
            animation: none;
          }

          .gg-wa-launcher,
          .gg-wa-close,
          .gg-wa-action {
            transition: none;
          }

          .gg-wa-launcher:hover,
          .gg-wa-action:hover,
          .gg-wa-close:hover {
            transform: none;
          }
        }
      `}</style>

      {/* =================================
          WHATSAPP FLOATING WIDGET
      ================================= */}

      <div className="gg-wa-widget">

        {/* CONTACT POPUP */}

        {isOpen && (
          <div
            className="gg-wa-card"
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-labelledby={`${panelId}-title`}
          >
            <div className="gg-wa-header">

              <div className="gg-wa-header-icon">
                <SiWhatsapp size={21} aria-hidden="true" focusable="false" />
              </div>

              <div className="gg-wa-heading">
                <span>GREATERGOOD ECO</span>

                <h3 id={`${panelId}-title`}>
                  Let's talk.
                </h3>
              </div>

              <button
                type="button"
                className="gg-wa-close"
                aria-label="Close WhatsApp popup"
                onClick={() => setIsOpen(false)}
              >
                <X size={18} />
              </button>

            </div>

            <div className="gg-wa-content">

              <p className="gg-wa-description">
                Looking for wholesale styles, private label
                or sustainable fashion options? Our team
                would love to hear from you.
              </p>

              <div className="gg-wa-preview">

                <span className="gg-wa-preview-label">
                  MESSAGE PREVIEW
                </span>

                <p>{WHATSAPP_MESSAGE}</p>

              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="gg-wa-action"
                onClick={() => setIsOpen(false)}
              >
                <SiWhatsapp size={17} aria-hidden="true" focusable="false" />

                <span>Continue on WhatsApp</span>

                <ArrowUpRight size={17} />
              </a>

              <span className="gg-wa-footnote">
                Opens WhatsApp in a new tab.
              </span>

            </div>
          </div>
        )}

        {/* FLOATING BUTTON */}

        <button
          type="button"
          className="gg-wa-launcher"
          aria-label={
            isOpen
              ? "Close WhatsApp contact popup"
              : "Chat with Greatergood Eco on WhatsApp"
          }
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((previous) => !previous)}
        >
          <span className="gg-wa-icon">
            <SiWhatsapp size={25} aria-hidden="true" focusable="false" />
          </span>

          <span className="gg-wa-copy">
            <strong>Chat with us</strong>
            <small>WhatsApp</small>
          </span>

       
        </button>

      </div>
    </>
  );
}

export default WhatsAppFloat;
