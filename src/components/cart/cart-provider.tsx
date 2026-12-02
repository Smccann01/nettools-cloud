"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { bundleProductId, type ProductId } from "@/lib/products";
import {
  calculateCartSubtotal,
  cartHasBundle,
  countCartItems,
  getCartLines,
  isProductId,
  normalizeCartItems,
  normalizeQuantity,
  type CartItem,
} from "@/lib/pricing";

const cartStorageKey = "nettools-cloud-cart-v1";

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  subtotalCents: number;
  itemCount: number;
  hasBundle: boolean;
  addItem: (productId: ProductId, quantity?: number) => void;
  updateQuantity: (productId: ProductId, quantity: number) => void;
  removeItem: (productId: ProductId) => void;
  replaceWithBundle: (quantity?: number) => void;
  clearCart: () => void;
  getQuantity: (productId: ProductId) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart() {
  if (typeof window === "undefined") {
    return [] satisfies CartItem[];
  }

  try {
    const raw = window.localStorage.getItem(cartStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];

    if (!Array.isArray(parsed)) {
      return [] satisfies CartItem[];
    }

    return normalizeCartItems(
      parsed.flatMap((item): CartItem[] => {
        if (
          typeof item?.productId !== "string" ||
          !isProductId(item.productId) ||
          typeof item?.quantity !== "number"
        ) {
          return [];
        }

        return [
          {
            productId: item.productId,
            quantity: normalizeQuantity(item.quantity),
          },
        ];
      }),
    );
  } catch {
    return [] satisfies CartItem[];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let canceled = false;
    const storedCart = readStoredCart();

    queueMicrotask(() => {
      if (canceled) {
        return;
      }

      setItems(storedCart);
      setHydrated(true);
    });

    return () => {
      canceled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(cartStorageKey, JSON.stringify(normalizeCartItems(items)));
  }, [hydrated, items]);

  const addItem = useCallback((productId: ProductId, quantity = 1) => {
    setItems((current) =>
      normalizeCartItems([
        ...current,
        { productId, quantity: normalizeQuantity(quantity) },
      ]),
    );
  }, []);

  const updateQuantity = useCallback((productId: ProductId, quantity: number) => {
    setItems((current) =>
      normalizeCartItems(
        current
          .map((item) =>
            item.productId === productId
              ? { ...item, quantity: normalizeQuantity(quantity) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      ),
    );
  }, []);

  const removeItem = useCallback((productId: ProductId) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const replaceWithBundle = useCallback((quantity = 1) => {
    setItems([
      {
        productId: bundleProductId,
        quantity: normalizeQuantity(quantity),
      },
    ]);
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(cartStorageKey);
    }
  }, []);

  const getQuantity = useCallback(
    (productId: ProductId) =>
      normalizeCartItems(items).find((item) => item.productId === productId)?.quantity ?? 0,
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items: normalizeCartItems(items),
      hydrated,
      subtotalCents: calculateCartSubtotal(items),
      itemCount: countCartItems(items),
      hasBundle: cartHasBundle(items),
      addItem,
      updateQuantity,
      removeItem,
      replaceWithBundle,
      clearCart,
      getQuantity,
    }),
    [
      addItem,
      clearCart,
      getQuantity,
      hydrated,
      items,
      removeItem,
      replaceWithBundle,
      updateQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider.");
  }

  return context;
}

export { getCartLines };
