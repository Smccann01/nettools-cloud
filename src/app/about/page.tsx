import Image from "next/image";
import Link from "next/link";

import { buttonClassName } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Mando",
  description:
    "Meet Mando, the builder behind NetTools Cloud and its local-first Windows security and network utilities.",
  path: "/about",
});

const values = [
  {
    title: "Local first",
    body: "Tools should help you understand your own systems without forcing your work through someone else's cloud.",
  },
  {
    title: "Plain delivery",
    body: "Every NetTools Cloud app is free to download. Go straight from the app page to its installer without an account or checkout.",
  },
  {
    title: "Operator respect",
    body: "The apps are built for people doing the work: checking networks, protecting files, watching systems, and solving practical problems.",
  },
];

const builderNotes = [
  "Network visibility should be available to the person sitting in front of the machine.",
  "Security tools should explain what they see in clear language.",
  "Useful software can be focused, local, and still feel professional.",
];

export default function AboutPage() {
  return (
    <div className="site-shell py-16">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase text-[#60a5fa]">
            About Mando
          </p>
          <h1 className="mt-3 max-w-4xl text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
            Builder of local-first tools for people who work close to the metal.
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">
            Mando builds {siteConfig.name} as a practical collection of Windows
            utilities for network checks, diagnostics, secure storage, and direct
            operator workflows. The idea is simple: give people tools they can
            run locally, understand quickly, and keep without a subscription
            maze.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className={buttonClassName({ size: "lg" })} href="/products">
              Explore the free tools
            </Link>
            <Link
              className={buttonClassName({ variant: "secondary", size: "lg" })}
              href="/ecosystem"
            >
              Explore the ecosystem
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(96,165,250,0.16),transparent_36%),radial-gradient(circle_at_80%_80%,rgba(128,184,255,0.12),transparent_34%)]" />
          <div className="relative grid gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
            <div className="mx-auto h-44 w-44 overflow-hidden rounded-full border border-[#60a5fa]/40 bg-zinc-950 shadow-[0_0_40px_rgba(96,165,250,0.18)] sm:mx-0">
              <Image
                alt="Mando, builder of NetTools Cloud"
                className="h-full w-full object-cover"
                height={360}
                priority
                src="/images/about/steve.png"
                width={360}
              />
            </div>
            <div>
              <p className="font-mono text-sm uppercase tracking-[0.18em] text-[#80b8ff]">
                Mando
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-zinc-50">
                Independent builder. Systems thinker. Security-focused tinkerer.
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                NetTools Cloud is built around a stubborn belief that good tools
                should make users more capable. The apps are small enough to
                understand, direct enough to trust, and serious enough to use
                when something on the network needs an answer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-5 md:grid-cols-3">
        {values.map((item) => (
          <article
            className="rounded-lg border border-white/10 bg-white/[0.035] p-6"
            key={item.title}
          >
            <h2 className="text-lg font-semibold text-zinc-50">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-14 grid gap-8 rounded-lg border border-white/10 bg-[#080c12] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.28)] lg:grid-cols-[0.8fr_1.2fr] lg:p-8">
        <div>
          <p className="text-sm font-semibold uppercase text-[#60a5fa]">
            The build philosophy
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-50">
            Software should give you leverage, not another dashboard to babysit.
          </h2>
        </div>
        <div className="grid gap-4">
          {builderNotes.map((note) => (
            <p
              className="rounded-md border border-white/10 bg-white/[0.035] px-4 py-3 text-sm leading-6 text-zinc-300"
              key={note}
            >
              {note}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-semibold text-zinc-50">
          Why NetTools Cloud exists
        </h2>
        <p className="mt-4 text-base leading-7 text-zinc-400">
          The brand is a home for focused desktop software: utilities that help
          users inspect, convert, monitor, secure, and move with confidence.
          Every product can grow on its own, but the promise stays the same:
          local-first tools, transparent distribution, and a clean path from
          question to answer.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className={buttonClassName({ variant: "secondary", size: "lg" })}
            href="/contact"
          >
            Contact Mando
          </Link>
          <Link
            className={buttonClassName({ variant: "ghost", size: "lg" })}
            href="/privacy"
          >
            Read privacy policy
          </Link>
        </div>
      </section>
    </div>
  );
}
