import { personal, socialLinks } from "@/lib/siteData";

/**
 * Footer with social links and ownership details.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-brown/25 bg-brand-black px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-lg text-brand-sand">{personal.name}</p>
          <p className="text-sm text-brand-muted">{personal.title}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.14em] text-brand-muted">
            {year} All Rights Reserved
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-brand-green/45 px-4 text-sm text-brand-sand transition hover:bg-brand-green/15"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
