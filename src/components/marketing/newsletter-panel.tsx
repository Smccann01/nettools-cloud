import Link from "next/link";

import { buttonClassName } from "@/components/ui/button";

export function NewsletterPanel() {
  return (
    <section className="site-shell pb-16">
      <div className="grid gap-6 rounded-lg border border-white/10 bg-[#0a0d12] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-50">
            Release updates without the noise.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Get notified when manuals, installers, and v1.x maintenance releases are ready.
          </p>
        </div>
        <Link className={buttonClassName({ variant: "primary", size: "lg" })} href="/contact">
          Request updates
        </Link>
      </div>
    </section>
  );
}
