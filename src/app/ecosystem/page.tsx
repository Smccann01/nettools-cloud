import Link from "next/link";
import Image from "next/image";

import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonClassName } from "@/components/ui/button";
import {
  ecosystemIncidentSteps,
  ecosystemOperationalLoop,
  ecosystemPlatformThinking,
  ecosystemPositioningStatements,
  ecosystemProducts,
  ecosystemSummary,
  ecosystemWorkflow,
  ironCladVaultSpotlight,
  netEyeSpotlight,
} from "@/lib/ecosystem";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";
import { brandPalettes, type BrandPalette } from "@/lib/brand-palettes";

export const metadata = pageMetadata({
  title: "NetTools Ecosystem",
  description:
    "Unified overview of HoneyMesh, WireTuna, and NetTools Cloud across active defense, packet visibility, and local-first operator tooling.",
  path: "/ecosystem",
});

type AppLogo = {
  src: string;
  alt: string;
};

const netToolsLogo = {
  src: "/images/brand/nettools-logo.png",
  alt: "NetTools Cloud app logo",
} satisfies AppLogo;

const appLogos: Record<string, AppLogo> = {
  HoneyMesh: {
    src: "/images/brand/honeymesh-logo.png",
    alt: "HoneyMesh logo",
  },
  WireTuna: {
    src: "/images/brand/wiretuna-logo.png",
    alt: "WireTuna logo",
  },
  "NetTools Cloud": netToolsLogo,
  NetView: {
    ...netToolsLogo,
    alt: "NetView app logo",
  },
  NetEye: {
    ...netToolsLogo,
    alt: "NetEye app logo",
  },
  "NetP2P Chat": {
    ...netToolsLogo,
    alt: "NetP2P Chat app logo",
  },
  "IronClad Vault": {
    ...netToolsLogo,
    alt: "IronClad Vault app logo",
  },
};

const workflowPalettes: Record<string, BrandPalette> = {
  Observe: brandPalettes.wiretuna,
  Analyze: brandPalettes.wiretuna,
  Defend: brandPalettes.honeymesh,
  Contain: brandPalettes.nettools,
  Share: brandPalettes.honeymesh,
  Operate: brandPalettes.nettools,
  Recover: brandPalettes.nettools,
};

function getAppPalette(name: string) {
  if (name.includes("HoneyMesh")) {
    return brandPalettes.honeymesh;
  }

  if (name.includes("WireTuna")) {
    return brandPalettes.wiretuna;
  }

  return brandPalettes.nettools;
}

function accentCardStyle(palette: BrandPalette) {
  return {
    background: `linear-gradient(135deg, ${palette.surface}, rgba(255,255,255,0.03))`,
    borderColor: palette.border,
    boxShadow: `0 18px 60px ${palette.glow}`,
  };
}

function LogoMark({
  logo,
  palette = brandPalettes.nettools,
  className = "h-14 w-14",
}: {
  logo: AppLogo;
  palette?: BrandPalette;
  className?: string;
}) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-lg border bg-[#0b1118] shadow-[0_12px_35px_rgba(0,0,0,0.28)] ${className}`}
      style={{
        background: `linear-gradient(135deg, ${palette.dark}, ${palette.surfaceStrong})`,
        borderColor: palette.border,
        boxShadow: `0 0 32px ${palette.glow}`,
      }}
    >
      <Image
        alt={logo.alt}
        className="object-cover"
        fill
        sizes="96px"
        src={logo.src}
      />
    </span>
  );
}

function AppButton({ href, name }: { href: string; name: string }) {
  const logo = appLogos[name] ?? netToolsLogo;
  const palette = getAppPalette(name);
  const style = {
    background: `linear-gradient(135deg, ${palette.surface}, rgba(255,255,255,0.045))`,
    borderColor: palette.border,
    boxShadow: `0 0 24px ${palette.glow}`,
    color: palette.accentText,
  };

  if (href.startsWith("http")) {
    return (
      <a
        className={buttonClassName({
          variant: "secondary",
          size: "md",
          className: "gap-2",
        })}
        href={href}
        rel="noopener noreferrer"
        style={style}
        target="_blank"
      >
        <Image
          alt=""
          aria-hidden="true"
          className="h-5 w-5 rounded-sm object-cover"
          height={20}
          src={logo.src}
          width={20}
        />
        View {name}
      </a>
    );
  }

  return (
    <Link
      className={buttonClassName({
        variant: "secondary",
        size: "md",
        className: "gap-2",
      })}
      href={href}
      style={style}
    >
      <Image
        alt=""
        aria-hidden="true"
        className="h-5 w-5 rounded-sm object-cover"
        height={20}
        src={logo.src}
        width={20}
      />
      View {name}
    </Link>
  );
}

export default function EcosystemPage() {
  const ecosystemSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NetTools Ecosystem: Unified Overview",
    description: ecosystemSummary,
    url: absoluteUrl("/ecosystem"),
    about: ecosystemProducts.map((product) => ({
      "@type": "SoftwareApplication",
      name: product.name,
      applicationCategory: product.category,
      operatingSystem: product.platform,
      url: product.website,
      description: product.description,
    })),
  };

  return (
    <>
      <JsonLd data={ecosystemSchema} />
      <div className="mx-auto w-full max-w-[104rem] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p
            className="text-sm font-semibold uppercase"
            style={{ color: brandPalettes.nettools.accentText }}
          >
            NetTools Ecosystem
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-zinc-50 sm:text-5xl">
            Unified visibility, defense, and operator control.
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">{ecosystemSummary}</p>
          <p className="mt-5 text-base leading-7 text-zinc-400">
            Together, HoneyMesh, WireTuna, and NetTools Cloud tools like
            IronClad Vault and NetEye give security-conscious administrators,
            homelab operators, and infrastructure teams a local-first path from
            raw observation to high-confidence blocking and daily operations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link className={buttonClassName({ size: "lg" })} href="/products">
              Browse NetTools Cloud products
            </Link>
            <Link
              className={buttonClassName({ variant: "secondary", size: "lg" })}
              href="/about"
            >
              Read about the storefront
            </Link>
          </div>
        </div>

        <section className="mt-16">
          <SectionHeading
            eyebrow="Platform roles"
            title="Three tools, one operator workflow."
            description="Each product solves a different part of the same operational problem: seeing, understanding, and defending your environment without handing control to hosted platforms."
            align="center"
            accentColor={brandPalettes.nettools.accentText}
            keepTitleOnOneLine
          />
          <div className="mt-8 grid gap-5 xl:grid-cols-3">
            {ecosystemProducts.map((product) => (
              <article
                className="min-w-0 rounded-lg border p-6"
                key={product.name}
                style={accentCardStyle(product.palette)}
              >
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                  <div className="flex min-w-0 items-center gap-4">
                    <LogoMark
                      className="h-16 w-16"
                      logo={product.logo}
                      palette={product.palette}
                    />
                    <div className="min-w-0">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.18em]"
                        style={{ color: product.palette.accentText }}
                      >
                        {product.category}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-zinc-50">
                        {product.name}
                      </h2>
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded-md border bg-black/25 px-3 py-1 text-xs font-medium text-zinc-300"
                    style={{ borderColor: product.palette.border }}
                  >
                    {product.platform}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-zinc-300">
                  {product.description}
                </p>
                <a
                  className="mt-5 inline-flex text-sm font-semibold hover:text-white"
                  href={product.website}
                  rel="noopener noreferrer"
                  style={{ color: product.palette.accentText }}
                  target="_blank"
                >
                  {product.website.replace(/^https?:\/\//, "")}
                </a>
                <div className="mt-5">
                  <AppButton href={product.viewHref} name={product.name} />
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-zinc-100">Key capabilities</h3>
                  <ul className="mt-3 space-y-3 text-sm leading-6 text-zinc-400">
                    {product.capabilities.map((item) => (
                      <li className="flex gap-3" key={item}>
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm"
                          style={{ backgroundColor: product.palette.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-zinc-100">When to use it</h3>
                  <ul className="mt-3 space-y-3 text-sm leading-6 text-zinc-400">
                    {product.useCases.map((item) => (
                      <li className="flex gap-3" key={item}>
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm"
                          style={{ backgroundColor: product.palette.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="mt-6 rounded-lg border bg-black/24 p-4"
                  style={{
                    background: product.palette.surface,
                    borderColor: product.palette.border,
                  }}
                >
                  <h3 className="text-sm font-semibold text-zinc-100">Role in the ecosystem</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{product.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading
            eyebrow="Platform level"
            title={ecosystemPlatformThinking.title}
            description={ecosystemPlatformThinking.body}
            align="center"
            accentColor={brandPalettes.nettools.accentText}
            keepTitleOnOneLine
          />
          <div
            className="mt-8 rounded-lg border p-6"
            style={accentCardStyle(brandPalettes.nettools)}
          >
            <p
              className="text-center text-sm font-semibold uppercase tracking-[0.18em]"
              style={{ color: brandPalettes.nettools.accentText }}
            >
              The NetTools Operational Loop
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
              {ecosystemOperationalLoop.map((step, index) => {
                const palette = workflowPalettes[step] ?? brandPalettes.nettools;

                return (
                  <div
                    className="rounded-lg border bg-black/24 p-4 text-center"
                    key={step}
                    style={accentCardStyle(palette)}
                  >
                    <p
                      className="text-xs font-semibold"
                      style={{ color: palette.accentText }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-zinc-50">{step}</p>
                  </div>
                );
              })}
            </div>
            <p className="mx-auto mt-6 max-w-4xl text-center text-sm leading-6 text-zinc-400">
              Each component plays a precise role in helping you regain and
              maintain control of your network, from the first sign of trouble
              to a fully restored, trusted state.
            </p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {ecosystemWorkflow.map((step, index) => {
              const palette = workflowPalettes[step.title] ?? brandPalettes.nettools;

              return (
                <article
                  className="rounded-lg border p-5"
                  key={step.title}
                  style={accentCardStyle(palette)}
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.18em]"
                    style={{ color: palette.accentText }}
                  >
                    Step {index + 1}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-zinc-50">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{step.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading
            eyebrow="End-to-end scenario"
            title="From first signal to full recovery."
            description="Your infrastructure is under attack. Unknown processes are generating suspicious traffic, and you need a clear path from visibility to a trusted state."
            align="center"
            accentColor={brandPalettes.nettools.accentText}
            keepTitleOnOneLine
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {ecosystemIncidentSteps.map((step, index) => {
              const palette = getAppPalette(step.tools[0]?.name ?? "NetTools Cloud");

              return (
                <article
                  className="rounded-lg border p-6"
                  key={step.phase}
                  style={accentCardStyle(palette)}
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.18em]"
                    style={{ color: palette.accentText }}
                  >
                    Step {index + 1}: {step.phase}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-zinc-50">
                    {step.title}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {step.tools.map((tool) => (
                      <AppButton href={tool.href} key={tool.name} name={tool.name} />
                    ))}
                  </div>
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-zinc-400">
                    {step.points.map((point) => (
                      <li className="flex gap-3" key={point}>
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm"
                          style={{ backgroundColor: palette.accent }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div
                    className="mt-5 rounded-lg border bg-black/24 p-4"
                    style={{
                      background: palette.surface,
                      borderColor: palette.border,
                    }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{ color: palette.accentText }}
                    >
                      Outcome
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-300">
                      {step.outcome}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading
            eyebrow="Protection layer"
            title="IronClad Vault safeguards what matters during an attack."
            description="When systems are unstable or under active pressure, the vault becomes the place for recovery material, sensitive evidence, credentials, and controlled file delivery."
            align="center"
            accentColor={brandPalettes.nettools.accentText}
            keepTitleOnOneLine
          />
          <div
            className="mt-8 rounded-lg border p-6"
            style={accentCardStyle(ironCladVaultSpotlight.palette)}
          >
            <div className="flex items-center gap-4">
              <LogoMark
                logo={ironCladVaultSpotlight.logo}
                palette={ironCladVaultSpotlight.palette}
              />
              <h2 className="text-2xl font-semibold text-zinc-50">
                {ironCladVaultSpotlight.name}
              </h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-300">
              {ironCladVaultSpotlight.summary}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {ironCladVaultSpotlight.pillars.map((pillar) => (
                <article
                  className="rounded-lg border bg-black/24 p-4"
                  key={pillar.title}
                  style={{
                    background: ironCladVaultSpotlight.palette.surface,
                    borderColor: ironCladVaultSpotlight.palette.border,
                  }}
                >
                  <h3
                    className="text-sm font-semibold uppercase tracking-[0.18em]"
                    style={{ color: ironCladVaultSpotlight.palette.accentText }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-zinc-100">
                During an active incident
              </h3>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-zinc-400">
                {ironCladVaultSpotlight.attackUseCases.map((item) => (
                  <li className="flex gap-3" key={item}>
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm"
                      style={{
                        backgroundColor: ironCladVaultSpotlight.palette.accent,
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-sm leading-6 text-zinc-400">
              {ironCladVaultSpotlight.role}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <AppButton href={ironCladVaultSpotlight.href} name="IronClad Vault" />
              <Link
                className={buttonClassName({ variant: "secondary", size: "md" })}
                href="/products"
              >
                Browse NetTools Cloud tools
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading
            eyebrow="Diagnostics layer"
            title="NetEye keeps latency and route checks inside the ecosystem."
            description="When traffic is suspicious or unstable, NetEye gives operators a direct way to validate connectivity, latency, packet loss, and path changes without leaving the local-first workflow."
            align="center"
            accentColor={brandPalettes.nettools.accentText}
            keepTitleOnOneLine
          />
          <div
            className="mt-8 rounded-lg border p-6"
            style={accentCardStyle(netEyeSpotlight.palette)}
          >
            <div className="flex items-center gap-4">
              <LogoMark logo={netEyeSpotlight.logo} palette={netEyeSpotlight.palette} />
              <h2 className="text-2xl font-semibold text-zinc-50">
                {netEyeSpotlight.name}
              </h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-300">
              {netEyeSpotlight.summary}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-zinc-400">
              {netEyeSpotlight.capabilities.map((item) => (
                <li className="flex gap-3" key={item}>
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: netEyeSpotlight.palette.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-zinc-400">
              {netEyeSpotlight.role}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <AppButton href={netEyeSpotlight.href} name="NetEye" />
              <Link
                className={buttonClassName({ variant: "secondary", size: "md" })}
                href="/products"
              >
                Browse NetTools Cloud tools
              </Link>
            </div>
          </div>
        </section>

        <section
          className="mt-16 rounded-lg border p-6 sm:p-8"
          style={accentCardStyle(brandPalettes.nettools)}
        >
          <SectionHeading
            eyebrow="Positioning"
            title="A local-first networking and security platform."
            description={ecosystemPositioningStatements.recommended}
            align="center"
            accentColor={brandPalettes.nettools.accentText}
            keepTitleOnOneLine
          />
          <div className="mx-auto mt-8 grid max-w-7xl gap-4 md:grid-cols-3">
            <article
              className="rounded-lg border p-5"
              style={accentCardStyle(brandPalettes.nettools)}
            >
              <p
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: brandPalettes.nettools.accentText }}
              >
                Concise
              </p>
              <p className="mt-3 text-lg font-semibold text-zinc-50">
                {ecosystemPositioningStatements.concise}
              </p>
            </article>
            <article
              className="rounded-lg border p-5"
              style={accentCardStyle(brandPalettes.nettools)}
            >
              <p
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: brandPalettes.nettools.accentText }}
              >
                Signature
              </p>
              <p className="mt-3 text-lg font-semibold text-zinc-50">
                {ecosystemPositioningStatements.signature}
              </p>
            </article>
            <article
              className="rounded-lg border p-5"
              style={accentCardStyle(brandPalettes.nettools)}
            >
              <p
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: brandPalettes.nettools.accentText }}
              >
                Real value
              </p>
              <p className="mt-3 text-lg font-semibold text-zinc-50">
                {ecosystemPositioningStatements.realValue}
              </p>
            </article>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {ecosystemProducts.map((product) => (
              <article
                className="rounded-lg border p-5"
                key={product.name}
                style={accentCardStyle(product.palette)}
              >
                <div className="flex items-center gap-3">
                  <LogoMark
                    className="h-10 w-10"
                    logo={product.logo}
                    palette={product.palette}
                  />
                  <h2 className="text-lg font-semibold text-zinc-50">
                    {product.name}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{product.oneLine}</p>
                <div className="mt-5">
                  <AppButton href={product.viewHref} name={product.name} />
                </div>
              </article>
            ))}
            <article
              className="rounded-lg border p-5"
              style={accentCardStyle(ironCladVaultSpotlight.palette)}
            >
              <div className="flex items-center gap-3">
                <LogoMark
                  className="h-10 w-10"
                  logo={ironCladVaultSpotlight.logo}
                  palette={ironCladVaultSpotlight.palette}
                />
                <h2 className="text-lg font-semibold text-zinc-50">
                  {ironCladVaultSpotlight.name}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {ironCladVaultSpotlight.oneLine}
              </p>
              <div className="mt-5">
                <AppButton
                  href={ironCladVaultSpotlight.href}
                  name={ironCladVaultSpotlight.name}
                />
              </div>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
