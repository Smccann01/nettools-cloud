import {
  bundleProductId,
  getBundleProduct,
  getProductById,
  products,
  type Product,
  type ProductId,
} from "@/lib/products";

export type CartItem = {
  productId: ProductId;
  quantity: number;
};

export type CartLine = CartItem & {
  product: Product;
  lineTotalCents: number;
};

export const maxLicenseQuantity = 10;

export function formatPrice(cents: number) {
  if (cents <= 0) {
    return "Free";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function isProductId(value: string): value is ProductId {
  return products.some((product) => product.id === value);
}

export function normalizeQuantity(quantity: number) {
  if (!Number.isFinite(quantity)) {
    return 1;
  }

  return Math.min(maxLicenseQuantity, Math.max(1, Math.floor(quantity)));
}

export function normalizeCartItems(items: readonly CartItem[]) {
  const bundleEntry = items.find(
    (item) => item.productId === bundleProductId && item.quantity > 0,
  );

  if (bundleEntry) {
    return [
      {
        productId: bundleProductId,
        quantity: normalizeQuantity(bundleEntry.quantity),
      },
    ] satisfies CartItem[];
  }

  const quantityByProduct = new Map<ProductId, number>();

  for (const item of items) {
    if (!getProductById(item.productId) || item.quantity <= 0) {
      continue;
    }

    const nextQuantity =
      (quantityByProduct.get(item.productId) ?? 0) + normalizeQuantity(item.quantity);
    quantityByProduct.set(item.productId, normalizeQuantity(nextQuantity));
  }

  return products
    .filter((product) => product.id !== bundleProductId)
    .flatMap((product) => {
      const quantity = quantityByProduct.get(product.id);

      return quantity ? [{ productId: product.id, quantity }] : [];
    });
}

export function getCartLines(items: readonly CartItem[]) {
  return normalizeCartItems(items).flatMap((item) => {
    const product = getProductById(item.productId);

    if (!product) {
      return [];
    }

    return [
      {
        ...item,
        product,
        lineTotalCents: product.priceCents * item.quantity,
      },
    ];
  });
}

export function calculateCartSubtotal(items: readonly CartItem[]) {
  return getCartLines(items).reduce((total, line) => total + line.lineTotalCents, 0);
}

export function countCartItems(items: readonly CartItem[]) {
  return normalizeCartItems(items).reduce((total, item) => total + item.quantity, 0);
}

export function cartHasBundle(items: readonly CartItem[]) {
  return normalizeCartItems(items).some((item) => item.productId === bundleProductId);
}

export function getBundleRecommendation(items: readonly CartItem[]) {
  const normalized = normalizeCartItems(items);

  if (normalized.length === 0 || cartHasBundle(normalized)) {
    return null;
  }

  if (normalized.some((item) => item.quantity > 1)) {
    return null;
  }

  const bundle = getBundleProduct();
  const distinctIndividualItems = normalized.filter(
    (item) => item.productId !== bundleProductId,
  );
  const individualTotal = distinctIndividualItems.reduce((total, item) => {
    const product = getProductById(item.productId);
    return product ? total + product.priceCents : total;
  }, 0);

  if (distinctIndividualItems.length >= 3 && individualTotal > bundle.priceCents) {
    return {
      type: "savings" as const,
      bundle,
      savingsCents: individualTotal - bundle.priceCents,
    };
  }

  if (distinctIndividualItems.length >= 2) {
    return {
      type: "coverage" as const,
      bundle,
      savingsCents: Math.max(0, individualTotal - bundle.priceCents),
    };
  }

  return null;
}
