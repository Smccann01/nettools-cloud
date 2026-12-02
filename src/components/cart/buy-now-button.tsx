"use client";

import { useState } from "react";

import {
  buttonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button";
import { type ProductId } from "@/lib/products";

type BuyNowButtonProps = {
  productId: ProductId;
  className?: string;
  label?: string;
  loadingLabel?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export function BuyNowButton({
  productId,
  className,
  label = "Buy now",
  loadingLabel = "Opening checkout",
  size,
  variant = "primary",
}: BuyNowButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="grid gap-2">
      <button
        className={buttonClassName({ variant, size, className })}
        disabled={loading}
        onClick={async () => {
          setLoading(true);
          setError(null);

          try {
            const response = await fetch("/api/checkout", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                source: "buy_now",
                items: [{ productId, quantity: 1 }],
              }),
            });
            const payload = (await response.json()) as { url?: string; error?: string };

            if (!response.ok || !payload.url) {
              throw new Error(payload.error ?? "Checkout could not be started.");
            }

            window.location.assign(payload.url);
          } catch (checkoutError) {
            setError(
              checkoutError instanceof Error
                ? checkoutError.message
                : "Checkout could not be started.",
            );
          } finally {
            setLoading(false);
          }
        }}
        type="button"
      >
        {loading ? loadingLabel : label}
      </button>
      {error ? <p className="text-xs text-red-200">{error}</p> : null}
    </div>
  );
}
