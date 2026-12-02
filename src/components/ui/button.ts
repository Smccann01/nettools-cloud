export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80b8ff]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55",
    size === "sm" && "min-h-9 px-3 py-1.5 text-sm",
    size === "md" && "min-h-11 px-4 py-2 text-sm",
    size === "lg" && "min-h-12 px-5 py-3 text-base",
    variant === "primary" &&
      "bg-[#2563eb] text-white shadow-[0_8px_28px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8]",
    variant === "secondary" &&
      "border border-white/14 bg-white/[0.045] text-zinc-100 hover:border-white/24 hover:bg-white/[0.075]",
    variant === "ghost" && "text-zinc-200 hover:bg-white/[0.06]",
    variant === "danger" &&
      "border border-red-400/30 bg-red-500/10 text-red-100 hover:bg-red-500/16",
    className,
  );
}
