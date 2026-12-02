import Link from "next/link";

import { ProductCard } from "@/components/products/product-card";
import { cn } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getBundleProduct,
  getIndividualProducts,
  productCategories,
  products,
  type ProductCategoryId,
} from "@/lib/products";
import { JsonLd } from "@/components/ui/json-ld";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Free Windows Apps",
  description:
    "Download free Windows tools for network diagnostics, secure storage, encrypted chat and unit conversion. Get individual apps or the complete bundle.",
  path: "/products",
});

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;
  const activeCategory = productCategories.some((item) => item.id === category)
    ? (category as ProductCategoryId)
    : "all";
  const bundle = getBundleProduct();
  const orderedProducts = [bundle, ...getIndividualProducts()];
  const visibleProducts =
    activeCategory === "all"
      ? orderedProducts
      : products.filter((product) => product.category === activeCategory);

  return (
    <div className="site-shell py-12">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": absoluteUrl("/products#webpage"), name: "Free Windows Apps", url: absoluteUrl("/products"), isPartOf: { "@id": absoluteUrl("/#website") }, mainEntity: { "@type": "ItemList", itemListElement: visibleProducts.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: absoluteUrl(`/products/${product.slug}`) })) } }} />
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="The app library"
          as="h1"
          title="Free Windows apps and network tools."
          description="Five focused Windows apps. Every download is free, with no account or checkout required."
        />
        <div className="flex flex-wrap gap-2">
          <CategoryLink active={activeCategory === "all"} href="/products" label="All" />
          {productCategories.map((item) => (
            <CategoryLink
              active={activeCategory === item.id}
              href={`/products?category=${item.id}`}
              key={item.id}
              label={item.label}
            />
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}

function CategoryLink({
  active,
  href,
  label,
}: {
  active: boolean;
  href: string;
  label: string;
}) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md border px-3 py-2 text-sm font-medium transition",
        active
          ? "border-[#60a5fa]/40 bg-[#60a5fa]/12 text-[#bfdbfe]"
          : "border-white/10 bg-white/[0.035] text-zinc-400 hover:border-white/20 hover:text-zinc-100",
      )}
      href={href}
    >
      {label}
    </Link>
  );
}
