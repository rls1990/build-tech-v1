import type { Price, PricedFeature, PricedProject, ProjectPricing } from "../data/calculator";

export interface EstimateAnswers {
  type: string;
  size: string;
  languages: string;
  translation: string;
  updates: string;
  features: number[];
  unsure: boolean;
}
export type EstimateRange = { min: number; max: number };
const featureKeys: PricedFeature[] = ["form", "appointments", "onlinePayments", "delivery"];

function range(price: Price | undefined): EstimateRange | undefined {
  if (price === undefined) return undefined;
  const value = typeof price === "number" ? { min: price, max: price } : price;
  if (!value || !Number.isFinite(value.min) || !Number.isFinite(value.max) || value.min < 0 || value.max < value.min) return undefined;
  return value;
}

/** Si una respuesta o tarifa no permite calcular con seguridad, se solicita consulta. */
export function calculateEstimate(answers: EstimateAnswers, pricing: Partial<Record<PricedProject, ProjectPricing>>): EstimateRange | undefined {
  if (!["landing", "corporate", "catalog", "ecommerce"].includes(answers.type)) return;
  if (!["0", "1"].includes(answers.size) || !["0", "1", "2"].includes(answers.languages) || !["0", "1"].includes(answers.updates) || answers.unsure) return;
  if (answers.languages !== "0" && answers.translation !== "0") return;
  const config = pricing[answers.type as PricedProject];
  const base = range(config?.base);
  if (!config || !base) return;
  const parts = [base];
  const extras: (Price | undefined)[] = [];
  if (answers.size === "1") extras.push(config.largerSize);
  if (answers.languages === "1") extras.push(config.twoLanguages);
  if (answers.languages === "2") extras.push(config.threeOrMoreLanguages);
  if (answers.updates === "1") extras.push(config.selfManagedContent);
  for (const i of new Set(answers.features)) {
    if (!Number.isInteger(i) || i < 0 || i >= featureKeys.length || (i >= 2 && answers.type !== "ecommerce")) return;
    extras.push(config.features?.[featureKeys[i]]);
  }
  for (const extra of extras) {
    const value = range(extra);
    if (!value) return;
    parts.push(value);
  }
  const min = parts.reduce((total, value) => total + value.min, 0);
  const max = parts.reduce((total, value) => total + value.max, 0);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return;
  return { min, max };
}
