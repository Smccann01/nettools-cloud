import Link from "next/link";

import { buttonClassName } from "@/components/ui/button";

const previewFaqs = [
  {
    question: "Are the apps really free?",
    answer: "Yes. Every app and the complete bundle are free to download. No payment or account is required.",
  },
  {
    question: "Do the apps require a cloud account?",
    answer: "No. Download the installer and run the app on your Windows desktop.",
  },
  {
    question: "How are downloads delivered?",
    answer:
      "Choose Download free on any app page to get its installer directly.",
  },
];

export function FaqPreview() {
  return (
    <section className="site-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-[#60a5fa]">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-50">
            Straight answers before download.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400">
            Free downloads, clear documentation, and practical support for Windows users.
          </p>
          <Link className={buttonClassName({ variant: "secondary", className: "mt-6" })} href="/faq">
            Read full FAQ
          </Link>
        </div>
        <div className="grid gap-4">
          {previewFaqs.map((item) => (
            <article className="rounded-lg border border-white/10 bg-white/[0.035] p-5" key={item.question}>
              <h3 className="font-semibold text-zinc-50">{item.question}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
