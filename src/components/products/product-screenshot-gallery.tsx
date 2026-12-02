"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/components/ui/button";
import { type ProductImage } from "@/lib/products";

type ProductScreenshotGalleryProps = {
  productName: string;
  screenshots: readonly ProductImage[];
};

export function ProductScreenshotGallery({
  productName,
  screenshots,
}: ProductScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeScreenshot =
    activeIndex === null ? null : screenshots[activeIndex] ?? null;

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % screenshots.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? current
            : (current - 1 + screenshots.length) % screenshots.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, screenshots.length]);

  return (
    <>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {screenshots.map((screenshot, index) => (
          <button
            aria-label={`Open ${screenshot.alt} fullscreen`}
            className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#0a0d12] text-left transition hover:border-[#60a5fa]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80b8ff]"
            key={screenshot.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <Image
              alt={screenshot.alt}
              className="object-contain p-3 transition duration-200 group-hover:scale-[1.015]"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={screenshot.src}
            />
            <span className="absolute bottom-3 right-3 rounded-md border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-medium text-zinc-200 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              View fullscreen
            </span>
          </button>
        ))}
      </div>

      {activeScreenshot && activeIndex !== null ? (
        <div
          aria-label={`${productName} screenshot fullscreen viewer`}
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-[#05070a]/96 px-4 py-4 backdrop-blur-md sm:px-6"
          role="dialog"
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm font-semibold text-zinc-50">{productName}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Screenshot {activeIndex + 1} of {screenshots.length}
                </p>
              </div>
              <button
                className="rounded-md border border-white/10 bg-white/[0.055] px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80b8ff]"
                onClick={() => setActiveIndex(null)}
                type="button"
              >
                Close
              </button>
            </div>

            <div className="relative min-h-0 flex-1">
              <Image
                alt={activeScreenshot.alt}
                className="object-contain p-4 sm:p-6"
                fill
                priority
                sizes="100vw"
                src={activeScreenshot.src}
              />

              {screenshots.length > 1 ? (
                <>
                  <GalleryControl
                    className="left-0 sm:left-3"
                    label="Previous screenshot"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + screenshots.length) % screenshots.length,
                      )
                    }
                  >
                    Prev
                  </GalleryControl>
                  <GalleryControl
                    className="right-0 sm:right-3"
                    label="Next screenshot"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % screenshots.length)
                    }
                  >
                    Next
                  </GalleryControl>
                </>
              ) : null}
            </div>

            <p className="border-t border-white/10 pt-4 text-center text-sm leading-6 text-zinc-400">
              {activeScreenshot.alt}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

function GalleryControl({
  children,
  className,
  label,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      className={cn(
        "absolute top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-black/60 px-3 py-3 text-sm font-semibold text-zinc-100 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80b8ff]",
        className,
      )}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
