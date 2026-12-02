import { buttonClassName, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import type { ProductId } from "@/lib/products";

export function DownloadButton({ productId, label = "Download free", size = "md", variant = "primary", className }: {
  productId: ProductId; label?: string; size?: ButtonSize; variant?: ButtonVariant; className?: string;
}) {
  return <a className={buttonClassName({ size, variant, className })} href={`/downloads/free/${productId}`} download>
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" /></svg>
    {label}
  </a>;
}
