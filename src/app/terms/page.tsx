import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Read the NetTools Cloud terms of use for free Windows software downloads, website access, support, and acceptable use.",
  path: "/terms",
});

const sections = [
  {
    title: "Website use",
    body: "NetTools Cloud provides free downloads for Windows software. You agree to use the site lawfully and provide accurate contact information when requesting support.",
  },
  {
    title: "Pricing",
    body: "All current NetTools Cloud apps and the complete bundle are free to download. No payment or subscription is required.",
  },
  {
    title: "Access",
    body: "Installers are available directly from the app pages. You do not need to create an account or complete checkout.",
  },
  {
    title: "Digital delivery",
    body: "Download the published installer from the app page. Software usage and redistribution remain subject to the license terms for each release.",
  },
  {
    title: "Support",
    body: `Support requests can be sent to ${siteConfig.supportEmail}. Response times and support scope may vary by product and release status.`,
  },
  {
    title: "Previous purchases",
    body: "New downloads are free. For questions about a previous paid purchase, contact support with your purchase reference.",
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase text-[#60a5fa]">Terms</p>
      <h1 className="mt-3 text-4xl font-semibold text-zinc-50">Terms of Use</h1>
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
