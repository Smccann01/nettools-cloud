import { buttonClassName } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact & Windows App Support",
  description:
    "Contact NetTools Cloud for product support, licensing questions, and download delivery help.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-[#60a5fa]">Contact</p>
          <h1 className="mt-3 text-4xl font-semibold text-zinc-50">
            Support for download and delivery questions.
          </h1>
          <p className="mt-5 text-base leading-7 text-zinc-400">
            Use the form to draft a support email, or contact NetTools Cloud
            directly at{" "}
            <a className="text-zinc-100 underline" href={`mailto:${siteConfig.supportEmail}`}>
              {siteConfig.supportEmail}
            </a>
            .
          </p>
          <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.035] p-5">
            <h2 className="font-semibold text-zinc-50">Support scope</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-400">
              <li>Download and release questions</li>
              <li>Download delivery and release records</li>
              <li>Windows compatibility and product documentation</li>
            </ul>
          </div>
        </div>

        <form
          action={`mailto:${siteConfig.supportEmail}`}
          className="rounded-lg border border-white/10 bg-white/[0.035] p-6"
          encType="text/plain"
          method="post"
        >
          <div className="grid gap-5">
            <Field label="Name" name="name" type="text" />
            <Field label="Email" name="email" type="email" />
            <Field label="App name" name="product" type="text" />
            <label className="grid gap-2 text-sm font-medium text-zinc-200">
              Message
              <textarea
                className="min-h-36 rounded-md border border-white/10 bg-[#05070a] px-3 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-[#80b8ff]"
                name="message"
                placeholder="Tell us what you need help with."
                required
              />
            </label>
            <button className={buttonClassName({ size: "lg" })} type="submit">
              Draft support email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type,
}: {
  label: string;
  name: string;
  type: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-zinc-200">
      {label}
      <input
        className="rounded-md border border-white/10 bg-[#05070a] px-3 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-[#80b8ff]"
        name={name}
        required
        type={type}
      />
    </label>
  );
}
