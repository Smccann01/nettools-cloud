import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for NetTools Cloud free downloads and support contact handling.",
  path: "/privacy",
});

const sections = [
  { title: "Website operations", body: "We share daily website totals with our private operations dashboard at Tech Academy for up to 400 days. These counts group requests by page or product category, browser or crawler category, referring site category, response time and status. The reports exclude IP addresses, full URLs, account details, submitted content and payment data. This reporting adds no tracking cookies." },
  {
    title: "Overview",
    body: "NetTools Cloud publishes local-first Windows utilities through free download pages. The site is designed to keep downloads simple and does not require account creation for the current v1.x files.",
  },
  {
    title: "Information the site collects",
    body: "The site does not intentionally include analytics scripts, advertising trackers, tracking pixels, or behavioral profiling tools. Standard hosting logs may still be created by the hosting provider when a browser requests a page or download file. Those logs can include technical details such as IP address, user agent, requested URL, time of request, and response status.",
  },
  {
    title: "Digital delivery",
    body: "Installers are available as direct downloads without checkout. Download requests may appear in ordinary server or hosting logs for security, troubleshooting, and abuse prevention.",
  },
  {
    title: "Free downloads",
    body: "Current NetTools Cloud apps and the bundle are free. New downloads do not ask for payment details or require a Stripe checkout. Questions about historical paid purchases can be sent to support.",
  },
  {
    title: "Support contact",
    body: `If you contact support, NetTools Cloud may receive the information you choose to send, such as your name, email address, product name, issue details, screenshots, logs, or compatibility notes. That information is used to respond to the request and improve documentation or product delivery. Questions can be sent to ${siteConfig.supportEmail}.`,
  },
  {
    title: "Local software behavior",
    body: "The products are positioned as local-first Windows tools. The website does not add telemetry to the installers. Product-specific behavior, network access, local files, and operating system permissions should be reviewed in each product's documentation and release notes.",
  },
  {
    title: "Microsoft Store and third-party platforms",
    body: "Some package URLs are intended for Microsoft Partner Center or Microsoft Store submission workflows. Microsoft, the hosting provider, browser vendors, operating systems, and security services may process data under their own policies when you use their platforms or download infrastructure.",
  },
  {
    title: "Data retention",
    body: "Support messages may be retained as long as needed to resolve the request, maintain release records, prevent abuse, or satisfy reasonable business and legal needs. Hosting logs are controlled by the hosting provider's retention settings.",
  },
  {
    title: "Your choices",
    body: "You can choose not to contact support, avoid sending optional diagnostic details, or delete downloaded installers from your own system. To request deletion of support messages you sent, contact the support address listed on this site.",
  },
  {
    title: "Policy updates",
    body: "This policy may be updated when the site, products, hosting setup, download model, or support process changes. The date below reflects the current version of the policy.",
  },
];

export default function PrivacyPage() {
  return <LegalPage eyebrow="Privacy" title="Privacy Policy" sections={sections} />;
}

function LegalPage({
  eyebrow,
  title,
  sections,
}: {
  eyebrow: string;
  title: string;
  sections: readonly { title: string; body: string }[];
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase text-[#60a5fa]">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold text-zinc-50">{title}</h1>
      <p className="mt-4 text-sm text-zinc-500">Last updated October 7, 2026</p>
      <p className="mt-6 text-base leading-7 text-zinc-400">
        This policy explains how {siteConfig.name} handles information around
        the website, free downloads and support contact.
      </p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section
            className="rounded-lg border border-white/10 bg-white/[0.035] p-6"
            key={section.title}
          >
            <h2 className="text-xl font-semibold text-zinc-50">{section.title}</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
