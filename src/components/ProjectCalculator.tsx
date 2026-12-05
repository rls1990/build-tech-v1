import { useEffect, useRef, useState } from "react";
import { calculatorContent, calculatorUI, calculatorPricing } from "../data/calculator";
import { calculateEstimate } from "../lib/calculator-estimate";
import { LayoutTemplate, Building2, Boxes, ShoppingBag, PanelsTopLeft, Calculator, ArrowLeft, ArrowRight, RotateCcw, Copy, Mail, MessageCircle, Contact } from "lucide-react";
import type { HomeLocale } from "../data/home";

type Contact = { email?: string; whatsapp?: string };
type Props = { lang: HomeLocale; contact: Contact; contactHref: string };
const projectIcons = [LayoutTemplate, Building2, Boxes, ShoppingBag, PanelsTopLeft];
const inputClass = "accent-teal-700 size-4 shrink-0";
const fieldClass = "flex cursor-pointer items-start gap-3 rounded-lg border border-teal-900/10 bg-white p-4 text-sm leading-6 text-slate-700 has-checked:border-teal-600 has-checked:bg-teal-50";
const buttonClass = "inline-flex items-center justify-center gap-2 rounded bg-teal-700 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

export default function ProjectCalculator({ lang, contact, contactHref }: Props) {
  const text = calculatorContent[lang];
  const ui = calculatorUI[lang];
  const [step, setStep] = useState(0);
  const formRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const initialRender = useRef(true);
  useEffect(() => {
    if (initialRender.current) { initialRender.current = false; return; }
    stepRef.current?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [step]);
  const [type, setType] = useState("");
  const [size, setSize] = useState("");
  const [languages, setLanguages] = useState("");
  const [translation, setTranslation] = useState("");
  const [updates, setUpdates] = useState("");
  const [features, setFeatures] = useState<number[]>([]);
  const [unsure, setUnsure] = useState(false);
  const [support, setSupport] = useState("");
  const [error, setError] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const selected = text.types.find(item => item.id === type);
  const productBased = type === "catalog" || type === "ecommerce";
  const options = productBased ? ui.products : ui.sections;
  const needsTranslation = languages === "1" || languages === "2";
  const featureLabels = features.map(i => ui.featureOptions[i]).join(", ") || (unsure ? ui.unsure : ui.noFeatures);
  const lines = [`${text.steps.project}: ${selected?.label || ""}`];
  if (type !== "custom") lines.push(`${ui.size} ${options[Number(size)] ?? ""}`, `${ui.languages} ${ui.languageOptions[Number(languages)] ?? ""}`, ...(needsTranslation ? [`${ui.translation} ${ui.translationOptions[Number(translation)] ?? ""}`] : []), `${ui.updates} ${ui.updateOptions[Number(updates)] ?? ""}`, `${ui.features} ${featureLabels}`, `${ui.support} ${ui.supportOptions[Number(support)] ?? ""}`);
  const summary = lines.join("\n");
  const estimate = calculateEstimate({ type, size, languages, translation, updates, features, unsure }, calculatorPricing);
  const currency = new Intl.NumberFormat(lang === "es" ? "es-US" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  const estimatedPrice = estimate ? (estimate.min === estimate.max ? currency.format(estimate.min) : `${currency.format(estimate.min)} – ${currency.format(estimate.max)}`) : undefined;
  const quoteText = estimatedPrice ? `${ui.emailEstimate}: ${estimatedPrice} USD\n${text.estimateDisclaimer}` : text.customQuote;
  const message = `${ui.summary}\n\n${summary}\n\n${quoteText}\n${ui.recurring}`;
  const mailto = contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent(ui.summary)}&body=${encodeURIComponent(message)}` : undefined;
  let whatsapp: string | undefined;
  try { if (contact.whatsapp) { const url = new URL(contact.whatsapp); if (url.protocol === "https:" && ["wa.me", "api.whatsapp.com"].includes(url.hostname)) { url.searchParams.set("text", message); whatsapp = url.toString(); } } } catch { /* El enlace de contacto sigue disponible en la página de contacto. */ }
  function changeType(value: string) { if (value !== type) { setType(value); setSize(""); setLanguages(""); setTranslation(""); setUpdates(""); setFeatures([]); setUnsure(false); setSupport(""); } }
  function next() {
    const valid = step === 0 ? !!type : step === 1 ? !!size : step === 2 ? !!languages && (!needsTranslation || !!translation) : step === 3 ? !!updates : step === 4 ? true : !!support;
    if (!valid) { setError(true); return; }
    setError(false); setStep(step === 0 && type === "custom" ? 6 : step + 1);
  }
  function back() { setError(false); setStep(step === 6 && type === "custom" ? 0 : step - 1); }
  function reset() { setType(""); setSize(""); setLanguages(""); setTranslation(""); setUpdates(""); setFeatures([]); setUnsure(false); setSupport(""); setError(false); setCopyStatus(""); setStep(0); }
  function radios(name: string, items: readonly string[], value: string, set: (value: string) => void) { return <div className="mt-4 grid gap-3 sm:grid-cols-2">{items.map((item, i) => <label className={fieldClass} key={item}><input className={inputClass} type="radio" name={name} checked={value === String(i)} onChange={() => set(String(i))} />{item}</label>)}</div>; }
  const totalSteps = type === "custom" ? 2 : 7;
  const currentStep = type === "custom" && step === 6 ? 2 : step + 1;
  return <div ref={formRef} className="scroll-mt-[88px] rounded-xl border border-teal-900/10 bg-white p-5 shadow-sm md:scroll-mt-[110px] md:p-10">
    <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{ui.step} {currentStep} {ui.of} {totalSteps}</p>
    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-teal-50" aria-hidden="true"><div className="h-full rounded-full bg-teal-600 transition-[width] motion-reduce:transition-none" style={{ width: `${(currentStep / totalSteps) * 100}%` }} /></div>
    <div key={step} ref={stepRef} tabIndex={-1} className="calculator-step mt-8 outline-none" aria-live="polite">
      {step === 0 && <fieldset><legend className="text-2xl font-bold tracking-tight">{text.steps.project}</legend><div className="mt-5 grid gap-3 sm:grid-cols-2">{text.types.map((item, i) => { const Icon = projectIcons[i]; return <label className={`${fieldClass} calculator-option`} key={item.id}><input type="radio" name="type" className={inputClass} checked={type === item.id} onChange={() => changeType(item.id)} /><span><span className="mb-3 grid size-10 place-items-center rounded-lg bg-teal-50 text-teal-700"><Icon size={20} aria-hidden="true" /></span><strong className="block text-[#102b3a]">{item.label}</strong><span className="mt-1 block text-slate-600">{item.description}</span></span></label>; })}</div></fieldset>}
      {step === 1 && <fieldset><legend className="text-xl font-bold">{ui.size}</legend>{radios("size", options, size, setSize)}</fieldset>}
      {step === 2 && <div className="space-y-8"><fieldset><legend className="text-xl font-bold">{ui.languages}</legend>{radios("languages", ui.languageOptions, languages, value => { setLanguages(value); setTranslation(""); })}</fieldset>{needsTranslation && <fieldset><legend className="text-xl font-bold">{ui.translation}</legend>{radios("translation", ui.translationOptions, translation, setTranslation)}</fieldset>}</div>}
      {step === 3 && <fieldset><legend className="text-xl font-bold">{ui.updates}</legend><p className="mt-2 text-sm text-slate-600">{ui.updateHint}</p>{radios("updates", ui.updateOptions, updates, setUpdates)}</fieldset>}
      {step === 4 && <fieldset><legend className="text-xl font-bold">{ui.features}</legend><div className="mt-4 grid gap-3 sm:grid-cols-2">{ui.featureOptions.map((item, i) => (i < 2 || type === "ecommerce") && <label key={item} className={fieldClass}><input className={inputClass} type="checkbox" checked={features.includes(i)} onChange={e => { setUnsure(false); setFeatures(e.target.checked ? [...features, i] : features.filter(n => n !== i)); }} />{item}</label>)}<label className={fieldClass}><input className={inputClass} type="checkbox" checked={unsure} onChange={e => { setUnsure(e.target.checked); setFeatures([]); }} />{ui.unsure}</label></div></fieldset>}
      {step === 5 && <fieldset><legend className="text-xl font-bold">{ui.support}</legend>{radios("support", ui.supportOptions, support, setSupport)}</fieldset>}
      {step === 6 && <div><div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700"><Calculator size={22} aria-hidden="true" /></span><div><h2 className="text-2xl font-bold tracking-tight">{estimatedPrice ? ui.estimateTitle : ui.quote}</h2>{estimatedPrice ? <><p className="mt-2 text-sm text-slate-600">{ui.estimateDevelopment}</p><p className="mt-1 text-3xl font-bold tracking-tight text-teal-800">{estimatedPrice} <span className="text-sm">USD</span></p></> : <p className="mt-3 leading-7 text-slate-600">{text.customQuote}</p>}</div></div><div className="mt-6 rounded-lg bg-[#f3f7f5] p-5"><h3 className="font-bold">{ui.summary}</h3><p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">{summary}</p></div><p className="mt-5 text-sm leading-7 text-slate-600">{!estimatedPrice && <>{ui.development}<br /></>}{ui.recurring}<br />{text.estimateDisclaimer}</p><div className="mt-6 flex flex-wrap gap-3">{mailto && <a className={buttonClass} href={mailto}><Mail size={17} aria-hidden="true" />{ui.sendEmail}</a>}{whatsapp && <a className={buttonClass} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" />{ui.sendWhatsapp}</a>}<a className="inline-flex items-center gap-2 rounded border border-teal-700 px-5 py-3 text-sm font-bold text-teal-700 hover:bg-teal-50" href={contactHref}><Contact size={17} aria-hidden="true" />{ui.contact}</a><button type="button" className="inline-flex items-center gap-2 rounded border border-teal-700 px-5 py-3 text-sm font-bold text-teal-700 hover:bg-teal-50" onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopyStatus(ui.copied); } catch { setCopyStatus(ui.copyFailed); } }}><Copy size={17} aria-hidden="true" />{ui.copy}</button></div><p className="mt-2 text-sm text-teal-700" role="status">{copyStatus}</p></div>}
    </div>
    {error && <p className="mt-5 text-sm font-medium text-red-700" role="alert">{ui.choose}</p>}
    <div className="mt-8 flex flex-wrap gap-3">{step > 0 && <button type="button" onClick={back} className="inline-flex items-center gap-2 rounded border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"><ArrowLeft size={17} aria-hidden="true" />{ui.back}</button>}{step < 6 ? <button type="button" onClick={next} className={buttonClass}>{step === 5 ? ui.result : ui.next}<ArrowRight size={17} aria-hidden="true" /></button> : <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"><RotateCcw size={17} aria-hidden="true" />{ui.restart}</button>}</div>
  </div>;
}
