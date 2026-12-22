import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "greatergood_inquiry_bag_v1";

const InquiryBagContext = createContext(null);

export function InquiryBagProvider({ children }) {
  const [items, setItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(
            parsed.map((item) => {
              const quoteItem = { ...item };
              delete quoteItem.priceUsd;
              return quoteItem;
            })
          );
        }
      }
    } catch {
      // Safe fallback when storage is unavailable
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Safe fallback
    }
  }, [items]);

  const addItem = (product, options = {}) => {
    const size = options.size || "M";
    const color = options.color || product.colorName;
    const qty = options.qty || 1;
    const key = `${product.slug}__${size}__${color}`;

    setItems((prev) => {
      const existing = prev.find((it) => it.key === key);
      if (existing) {
        return prev.map((it) =>
          it.key === key ? { ...it, qty: it.qty + qty } : it
        );
      }
      return [
        ...prev,
        {
          key,
          slug: product.slug,
          sku: product.sku,
          name: product.name,
          fabric: product.fabricComposition,
          image: product.images?.[0] || "",
          size,
          color,
          qty,
        },
      ];
    });
    setDrawerOpen(true);
  };

  const updateQty = (key, delta) => {
    setItems((prev) =>
      prev
        .map((it) => (it.key === key ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((it) => it.key !== key));
  };

  const clearBag = () => setItems([]);

  const totalCount = items.reduce((acc, it) => acc + it.qty, 0);

  return (
    <InquiryBagContext.Provider
      value={{
        items,
        totalCount,
        drawerOpen,
        setDrawerOpen,
        addItem,
        updateQty,
        removeItem,
        clearBag,
      }}
    >
      {children}
    </InquiryBagContext.Provider>
  );
}

export function useInquiryBag() {
  const ctx = useContext(InquiryBagContext);
  if (!ctx) {
    return {
      items: [],
      totalCount: 0,
      drawerOpen: false,
      setDrawerOpen: () => {},
      addItem: () => {},
      updateQty: () => {},
      removeItem: () => {},
      clearBag: () => {},
    };
  }
  return ctx;
}
