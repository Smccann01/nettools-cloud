"use client";

import Link from "next/link";

import { CheckoutButton } from "@/components/cart/checkout-button";
import { getCartLines, useCart } from "@/components/cart/cart-provider";
import { ProductArt } from "@/components/products/product-art";
import { buttonClassName } from "@/components/ui/button";
import {
  bundleProductId,
  getIndividualProducts,
  lifetimeLicense,
} from "@/lib/products";
import {
  formatPrice,
  getBundleRecommendation,
  maxLicenseQuantity,
} from "@/lib/pricing";

export function CartPageClient() {
  const {
    hydrated,
    items,
    subtotalCents,
    hasBundle,
    updateQuantity,
    removeItem,
    replaceWithBundle,
  } = useCart();
  const lines = getCartLines(items);
  const recommendation = getBundleRecommendation(items);
  const bundleAppNames = new Intl.ListFormat("en", {
    style: "long",
    type: "conjunction",
  }).format(getIndividualProducts().map((product) => product.name));

  if (!hydrated) {
    return (
      <div className="site-shell py-16">
        <div className="h-48 animate-pulse rounded-lg border border-white/10 bg-white/[0.035]" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase text-[#60a5fa]">Cart</p>
        <h1 className="mt-3 text-4xl font-semibold text-zinc-50">
          Your cart is ready for tools.
        </h1>
        <p className="mt-4 text-base leading-7 text-zinc-400">
          Add individual apps or choose the NetTools Bundle for the full local-first toolkit.
        </p>
        <Link className={buttonClassName({ size: "lg", className: "mt-8" })} href="/products">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="site-shell py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase text-[#60a5fa]">Cart</p>
        <h1 className="mt-3 text-4xl font-semibold text-zinc-50">
          Review your licenses.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
          {hasBundle
            ? "The bundle includes every current NetTools Cloud app in one checkout."
            : "Your cart stores locally in this browser until checkout starts."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {lines.map((line) => (
            <article
              className="grid gap-5 rounded-lg border border-white/10 bg-white/[0.035] p-4 sm:grid-cols-[190px_1fr]"
              key={line.productId}
            >
              <ProductArt product={line.product} />
              <div className="flex min-w-0 flex-col">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-zinc-50">
                      <Link href={`/products/${line.product.slug}`}>
                        {line.product.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {line.product.shortDescription}
                    </p>
                  </div>
                  <p className="text-xl font-semibold text-zinc-50">
                    {formatPrice(line.lineTotalCents)}
                  </p>
                </div>
                {line.productId === bundleProductId ? (
                  <p className="mt-4 rounded-md border border-[#80b8ff]/20 bg-[#80b8ff]/8 px-3 py-2 text-sm text-[#b9d8ff]">
                    Includes {bundleAppNames}.
                  </p>
                ) : null}
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <label className="text-sm text-zinc-400" htmlFor={`quantity-${line.productId}`}>
                    Quantity
                  </label>
                  <select
                    className="rounded-md border border-white/10 bg-[#05070a] px-3 py-2 text-sm text-zinc-100 outline-none focus:border-[#80b8ff]"
                    id={`quantity-${line.productId}`}
                    onChange={(event) =>
                      updateQuantity(line.productId, Number(event.target.value))
                    }
                    value={line.quantity}
                  >
                    {Array.from({ length: maxLicenseQuantity }, (_, index) => index + 1).map(
                      (quantity) => (
                        <option key={quantity} value={quantity}>
                          {quantity}
                        </option>
                      ),
                    )}
                  </select>
                  <button
                    className={buttonClassName({ variant: "ghost", size: "sm" })}
                    onClick={() => removeItem(line.productId)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-white/10 bg-[#0a0d12] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <h2 className="text-lg font-semibold text-zinc-50">Order summary</h2>
            <div className="mt-5 space-y-3 border-b border-white/10 pb-5 text-sm text-zinc-400">
              <div className="flex justify-between gap-4">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-100">
                  {formatPrice(subtotalCents)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span>License</span>
                <span className="text-zinc-100">{lifetimeLicense}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Delivery</span>
                <span className="text-zinc-100">Digital</span>
              </div>
            </div>

            {recommendation ? (
              <div className="my-5 rounded-lg border border-[#60a5fa]/25 bg-[#60a5fa]/10 p-4">
                <h3 className="font-semibold text-[#bfdbfe]">
                  {recommendation.type === "savings"
                    ? `Save ${formatPrice(recommendation.savingsCents)} with the bundle`
                    : "Consider the full bundle"}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  Switch to NetTools Bundle for all current apps at{" "}
                  {formatPrice(recommendation.bundle.priceCents)}.
                </p>
                <button
                  className={buttonClassName({
                    variant: "secondary",
                    size: "sm",
                    className: "mt-4 w-full",
                  })}
                  onClick={() => replaceWithBundle()}
                  type="button"
                >
                  Switch to bundle
                </button>
              </div>
            ) : null}

            <div className="mt-5">
              <CheckoutButton />
            </div>
            <p className="mt-4 text-xs leading-5 text-zinc-500">
              Secure payment is handled by Stripe Checkout. Installers and license delivery should be connected through the webhook fulfillment hook.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
