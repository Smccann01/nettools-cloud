"use client";

import { useCart } from "@/components/cart/cart-provider";

export function CartCount() {
  const { hydrated, itemCount } = useCart();

  return (
    <span className="grid min-w-6 place-items-center rounded-md border border-white/10 bg-black/25 px-1.5 py-0.5 text-xs text-zinc-200">
      {hydrated ? itemCount : 0}
    </span>
  );
}
