import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Downloads & Windows Apps FAQ",
  description:
    "Answers about NetTools Cloud free downloads, updates, support, and Windows compatibility.",
  path: "/faq",
});

const faqs = [
  {
    category: "Free downloads",
    items: [
      {
        question: "Are all the apps free?",
        answer:
          "Yes. All five NetTools Cloud apps and the complete bundle are free to download. You do not need an account, a card or a subscription.",
      },
      {
        question: "Can I download individual apps?",
        answer:
          "Yes. Download each app separately, or get all five in the free NetTools Bundle ZIP.",
      },
      {
        question: "What happens if I download the bundle?",
        answer:
          "The bundle ZIP includes Conversion Calculator, NetView, NetEye, IronClad Vault, and NetP2P Chat.",
      },
    ],
  },
  {
    category: "Installers and updates",
    items: [
      {
        question: "How are downloads delivered?",
        answer:
          "Select Download free to download a Windows x64 MSI installer. The bundle downloads as a ZIP containing all five apps.",
      },
      {
        question: "Do the apps update automatically?",
        answer:
          "Download the latest available installer from the app page when a new release is published.",
      },
      {
        question: "Where are manuals stored?",
        answer:
          "Each app page has a Read manual link. You can open or save the manual before installing.",
      },
    ],
  },
  {
    category: "Compatibility and support",
    items: [
      {
        question: "Which platform is supported?",
        answer:
          "The current installers are for Windows 10 and Windows 11 on x64 systems. Check the app page for any additional requirements.",
      },
      {
        question: "Do the apps require cloud access?",
        answer:
          "The apps run locally. Network tools need network access and may require administrator permissions for capture or diagnostics.",
      },
      {
        question: "What is the support policy?",
        answer:
          "Support focuses on compatibility, installer availability, and clear release notes.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase text-[#60a5fa]">FAQ</p>
        <h1 className="mt-3 text-4xl font-semibold text-zinc-50">
          Clear answers for direct software downloads.
        </h1>
        <p className="mt-5 text-base leading-7 text-zinc-400">
          Questions about downloads, delivery, or compatibility can be
          sent to{" "}
          <a className="text-zinc-100 underline" href={`mailto:${siteConfig.supportEmail}`}>
            {siteConfig.supportEmail}
          </a>
          .
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {faqs.map((group) => (
          <section key={group.category}>
            <h2 className="text-2xl font-semibold text-zinc-50">{group.category}</h2>
            <div className="mt-5 grid gap-4">
              {group.items.map((item) => (
                <article className="rounded-lg border border-white/10 bg-white/[0.035] p-5" key={item.question}>
                  <h3 className="font-semibold text-zinc-50">{item.question}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{item.answer}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
