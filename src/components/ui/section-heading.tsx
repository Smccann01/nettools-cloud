import { cn } from "@/components/ui/button";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  keepTitleOnOneLine?: boolean;
  accentColor?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  keepTitleOnOneLine = false,
  accentColor = "#067ECF",
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        keepTitleOnOneLine ? "max-w-7xl" : "max-w-5xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow ? (
        <p
          className="mb-3 text-sm font-semibold uppercase"
          style={{ color: accentColor }}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          "text-3xl font-semibold text-zinc-50",
          keepTitleOnOneLine && "lg:whitespace-nowrap",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base leading-7 text-zinc-400">{description}</p>
      ) : null}
    </div>
  );
}
