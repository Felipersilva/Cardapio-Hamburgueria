/**
 * Persistência do cardápio editável:
 * - Carrega de /cardapio.json (arquivo público)
 * - Cache no localStorage do navegador
 * - No modo dev, grava de volta em public/cardapio.json via API
 */

export type SectionColor = "red" | "orange" | "green" | "yellow";
export type LancheItem = { name: string; description: string; preco: string; combo: string };
export type SimpleItem = { name: string; description: string; preco: string };
export type CervejaItem = { name: string; long: string; seiscentos: string };
export type CategoryMeta = { title: string; subtitle: string; color: SectionColor };

export interface SiteData {
  hero: { tagline: string; btnPrimary: string; btnSecondary: string; footerCta: string };
  contact: { instagram: string; telefone: string; endereco: string };
  categories: Record<string, CategoryMeta>;
  lanches: LancheItem[];
  veganos: LancheItem[];
  adicionais: SimpleItem[];
  porcoes: SimpleItem[];
  sobremesas: SimpleItem[];
  bebidas: SimpleItem[];
  cervejas: CervejaItem[];
}

const STORAGE_KEY = "bixiga-menu-v1";
const JSON_URL = "/cardapio.json";
const API_URL = "/api/cardapio";

function isSiteData(value: unknown): value is SiteData {
  if (!value || typeof value !== "object") return false;
  const d = value as SiteData;
  return Boolean(d.hero && d.contact && d.categories && Array.isArray(d.lanches));
}

/** Carrega do localStorage (edições salvas) ou do arquivo JSON público. */
export async function loadMenuData(): Promise<SiteData> {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as unknown;
      if (isSiteData(parsed)) return parsed;
    }
  } catch {
    /* ignora cache inválido */
  }

  try {
    const res = await fetch(`${JSON_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const parsed = (await res.json()) as unknown;
      if (isSiteData(parsed)) return parsed;
    }
  } catch {
    /* fallback abaixo */
  }

  throw new Error("Não foi possível carregar o cardápio.");
}

/** Salva no localStorage e tenta gravar no arquivo JSON (dev). */
export function saveMenuData(data: SiteData, options?: { syncJson?: boolean }) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (options?.syncJson !== false) {
    syncMenuJsonFile(data);
  }
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;

/** Grava public/cardapio.json com debounce (somente em npm run dev). */
export function syncMenuJsonFile(data: SiteData) {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data, null, 2),
    }).catch(() => {
      /* API indisponível em build estático — localStorage continua válido */
    });
  }, 400);
}

/** Remove cache local e recarrega do JSON original. */
export async function resetMenuData(): Promise<SiteData> {
  localStorage.removeItem(STORAGE_KEY);
  const res = await fetch(`${JSON_URL}?t=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Falha ao restaurar cardápio.");
  const parsed = (await res.json()) as unknown;
  if (!isSiteData(parsed)) throw new Error("JSON do cardápio inválido.");
  return parsed;
}

export function downloadMenuJson(data: SiteData, filename = "cardapio-bixiga.json") {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}
