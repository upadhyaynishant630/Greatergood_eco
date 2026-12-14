import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Check } from "lucide-react";
import { useInquiryBag } from "@/components/context/InquiryBagContext";

export function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const { addItem } = useInquiryBag();

  const primaryImg = product.images?.[0];
  const secondaryImg = product.images?.[1] || primaryImg;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, { size: "M", color: product.colorName, qty: 1 });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <article
      className="gg-product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="gg-product-thumb">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          style={{ display: "block", width: "100%", height: "100%" }}
        >
          <img
            src={hovered ? secondaryImg : primaryImg}
            alt={product.name}
            loading="lazy"
            className="gg-img-primary"
          />
        </Link>

        <span className="gg-product-badge">
          {product.isNew ? "New In" : "Made to Order"}
        </span>

        <button
          type="button"
          className="gg-product-quick-add"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to wholesale sample bag`}
          title="Add to Wholesale Sample Bag"
        >
          {addedFeedback ? <Check size={16} /> : <Plus size={16} />}
        </button>
      </div>

      <div className="gg-product-info">
        <div className="gg-product-title-row">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="gg-product-title"
          >
            {product.name}
          </Link>
          <span className="gg-product-price">${product.wholesalePriceUsd} FOB</span>
        </div>

        <span className="gg-product-fabric">{product.fabricComposition}</span>

        <div className="gg-swatch-row" aria-label={`Colorway: ${product.colorName}`}>
          {product.altColors.slice(0, 3).map((sw) => (
            <span
              key={sw.name}
              className="gg-swatch-dot"
              style={{ backgroundColor: sw.hex }}
              title={sw.name}
            />
          ))}
          <span
            style={{
              fontSize: "0.7rem",
              color: "var(--gg-muted)",
              marginLeft: "0.25rem",
            }}
          >
            {product.gsm} GSM
          </span>
        </div>
      </div>
    </article>
  );
}
