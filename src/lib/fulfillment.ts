import type Stripe from "stripe";

import { lifetimeLicense } from "@/lib/products";

export type FulfillmentRecord = {
  sessionId: string;
  customerEmail: string | null;
  productIds: string[];
  license: string;
  amountTotal: number | null;
};

export async function fulfillCheckoutSession(
  session: Stripe.Checkout.Session,
): Promise<FulfillmentRecord> {
  const productIds = session.metadata?.product_ids
    ? session.metadata.product_ids.split(",").filter(Boolean)
    : [];

  const record: FulfillmentRecord = {
    sessionId: session.id,
    customerEmail: session.customer_details?.email ?? session.customer_email ?? null,
    productIds,
    license: lifetimeLicense,
    amountTotal: session.amount_total,
  };

  // Add license email delivery or order persistence here when needed.
  console.info("Stripe checkout fulfilled", record);

  return record;
}
