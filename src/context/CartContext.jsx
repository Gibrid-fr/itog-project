import { useState, useEffect } from "react";
import { CartContext } from "./cart";

const STORAGE_KEY = "shop_cart_v1";

// Ленивая инициализация + защита от битого JSON
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const items = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(items)) return [];
    const seen = new Set();
    return items.filter((item) => {
      if (!Number.isSafeInteger(item?.productId) || seen.has(item.productId)) return false;
      if (typeof item.title !== "string" || !Number.isFinite(item.price) || item.price < 0) return false;
      if (!Number.isSafeInteger(item.quantity) || item.quantity <= 0) return false;
      seen.add(item.productId);
      return true;
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadCart());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Если браузер запретил запись, корзина продолжает работать в памяти.
    }
  }, [cart]);

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        { productId: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 },
      ];
    });
  }

  function changeQty(productId, delta) {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  function removeItem(productId) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  const value = { cart, addToCart, changeQty, removeItem, clearCart };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
