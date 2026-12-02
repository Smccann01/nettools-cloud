import { pageMetadata } from "@/lib/metadata";
import { lifetimeLicense } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Software License",
  description:
    "Software usage terms for NetTools Cloud desktop tools and the free v1.x releases.",
  path: "/license",
});

const sections = [
  {
    title: lifetimeLicense,
    body: "The current v1.x apps and bundle are free to download and use under these software usage terms. No payment or subscription is required.",
  },
  {
    title: "Permitted use",
    body: "Install and use the downloaded software on systems you own or administer, subject to any product-specific redistribution terms.",
  },
  {
    title: "Restrictions",
    body: "Do not resell, reverse engineer, rent, sublicense, or repackage installers unless separate written permission allows it.",
  },
  {
    title: "Updates",
    body: "The v1.x download line can include maintenance releases when those releases are made available. Major version upgrades may use separate terms.",
  },
  {
    title: "No tracking requirement",
    body: "The distribution model is designed for local-first software. Core use should not depend on a hosted account unless a future product explicitly documents otherwise.",
  },
  {
    title: "Warranty limits",
    body: "Digital software should be tested in your environment. Final warranty, liability, and support language should be reviewed before public launch.",
  },
];

export default function LicensePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase text-[#60a5fa]">License</p>
      <h1 className="mt-3 text-4xl font-semibold text-zinc-50">
        Software Usage Terms
      </h1>
      <p className="mt-4 text-sm text-zinc-500">Last updated October 7, 2026</p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section className="rounded-lg border border-white/10 bg-white/[0.035] p-6" key={section.title}>
            <h2 className="text-xl font-semibold text-zinc-50">{section.title}</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
