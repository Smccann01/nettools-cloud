"use client";

import { useState } from "react";

import { useCart } from "@/components/cart/cart-provider";
import { buttonClassName } from "@/components/ui/button";

export function CheckoutButton() {
  const { hydrated, items } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="grid gap-3">
      <button
        className={buttonClassName({ size: "lg", className: "w-full" })}
        disabled={!hydrated || items.length === 0 || loading}
        onClick={async () => {
          setLoading(true);
          setError(null);

          try {
            const response = await fetch("/api/checkout", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ source: "cart", items }),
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
        {loading ? "Opening Stripe Checkout" : "Checkout"}
      </button>
      {error ? <p className="text-sm leading-6 text-red-200">{error}</p> : null}
    </div>
  );
}
