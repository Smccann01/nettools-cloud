import Stripe from "stripe";

import { type Product } from "@/lib/products";

let stripe: Stripe | undefined;

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  stripe ??= new Stripe(secretKey);

  return stripe;
}

export function getStripePriceId(product: Product) {
  const configuredPriceId = process.env[product.stripePriceEnv]?.trim();
  const priceId = configuredPriceId?.startsWith("price_")
    ? configuredPriceId
    : product.stripePriceId;

  if (!priceId) {
    throw new Error(
      `${product.stripePriceEnv} is not configured and ${product.id} has no catalog fallback Price ID.`,
    );
  }

  if (!priceId.startsWith("price_")) {
    throw new Error(
      `${product.stripePriceEnv} must start with "price_". Remove the invalid override or replace it with the product's Stripe Price ID.`,
    );
  }

  return priceId;
}

export function getCheckoutOrigin(request: Request) {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

  if (configuredUrl) {
    return configuredUrl;
  }

  return new URL(request.url).origin;
}
