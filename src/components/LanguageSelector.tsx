import { ChevronDown, Globe2 } from "lucide-react";
import type { HomeLocale } from "../data/home";

interface Props {
  lang: HomeLocale;
  links: { locale: HomeLocale; href: string; label: string }[];
}

export default function LanguageSelector({ lang, links }: Props) {
  const current = links.find((item) => item.locale === lang);

  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-teal-900/15 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 [&::-webkit-details-marker]:hidden">
        <Globe2 size={17} aria-hidden="true" />
        <span className="sr-only">{lang === "es" ? "Idioma actual:" : "Current language:"} </span>
        <span>{current?.label}</span>
        <ChevronDown size={15} aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <nav aria-label={lang === "es" ? "Seleccionar idioma" : "Select language"} className="absolute right-0 top-full z-30 mt-2 min-w-36 rounded-md border border-teal-900/10 bg-white p-1 shadow-lg">
        {links.map(({ locale, href, label }) => (
          <a key={locale} href={href} lang={locale} hrefLang={locale} aria-current={lang === locale ? "true" : undefined} className={`block rounded px-3 py-2 text-sm transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-teal-700 ${lang === locale ? "bg-teal-50 font-bold text-teal-800" : "text-slate-700"}`}>
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
