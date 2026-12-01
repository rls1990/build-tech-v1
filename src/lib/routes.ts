import { users } from "../data/users-code";
import { navItems } from "../data/navbar-items";
import type { HomeLocale } from "../data/home";

export const locales: HomeLocale[] = ["es", "en"];
export const pagePaths = navItems.map((item) => item.path);

export function validateUsers() {
  if (!users.length) throw new Error("Añade un usuario predeterminado en src/data/users-code.ts.");
  const codes = new Set<string>();
  for (const user of users) {
    if (!/^[A-Za-z0-9_-]+$/.test(user.code) || codes.has(user.code)) {
      throw new Error(`Código de usuario inválido o duplicado: ${user.code}`);
    }
    if (!user.email?.trim()) throw new Error(`El usuario ${user.code} necesita un correo de contacto.`);
    codes.add(user.code);
  }
  return users;
}

export function pathFor(lang: HomeLocale, code: string, page = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${lang}/${encodeURIComponent(code)}/${page ? `${page}/` : ""}`;
}

export function defaultPath(lang: HomeLocale) {
  return pathFor(lang, validateUsers()[0].code);
}
