import { buttonClassName, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { bundleProductId, type ProductId } from "@/lib/products";

export function DownloadButton({ productId, label = "Download free", size = "md", variant = "primary", className }: {
  productId: ProductId; label?: string; size?: ButtonSize; variant?: ButtonVariant; className?: string;
}) {
  const bundle = productId === bundleProductId;
  return (
    <span className={["inline-flex min-w-0 flex-col gap-1", className].filter(Boolean).join(" ")}>
      <a className={buttonClassName({ size, variant })} href={`/downloads/free/${productId}`} download>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" /></svg>
        {label}
      </a>
      <small className="text-xs text-slate-300">{bundle ? "MSI installers in ZIP" : "Windows installer"} · Signed by Steven McCann</small>
    </span>
  );
}
