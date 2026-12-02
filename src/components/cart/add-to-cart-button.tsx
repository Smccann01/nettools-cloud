"use client";

import { useState } from "react";

import { useCart } from "@/components/cart/cart-provider";
import {
  buttonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button";
import { bundleProductId, type ProductId } from "@/lib/products";

type AddToCartButtonProps = {
  productId: ProductId;
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export function AddToCartButton({
  productId,
  className,
  size,
  variant = "primary",
}: AddToCartButtonProps) {
  const { addItem, getQuantity, hasBundle, hydrated } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const isBundle = productId === bundleProductId;
  const isIncludedByBundle = hasBundle && !isBundle;
  const quantity = getQuantity(productId);
  const isInCart = quantity > 0;

  const label = isIncludedByBundle
    ? "Included in bundle"
    : justAdded
      ? "Added"
      : isBundle && isInCart
        ? "Bundle in cart"
        : isInCart
          ? "Add another"
          : "Add to cart";

  return (
    <button
      className={buttonClassName({ variant, size, className })}
      disabled={!hydrated || isIncludedByBundle}
      onClick={() => {
        addItem(productId);
        setJustAdded(true);
        window.setTimeout(() => setJustAdded(false), 1200);
      }}
      type="button"
    >
      {label}
    </button>
  );
}
