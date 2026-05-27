/**
 * Persistência do cardápio editável (flyer 2025)
 */

export type SectionColor = "red" | "orange" | "green" | "yellow";
export type MenuItem = { name: string; description: string; preco: string };
export type BebidaItem = { name: string };
export type CategoryMeta = { title: string; subtitle: string; color: SectionColor };

export interface InstitutionalInfo {
  pagamento: string;
  horarioTitulo: string;
  horario: string;
  comboTitulo: string;
  comboDetalhe: string;
  welcome: string;
}

export interface SiteData {
  institutional: InstitutionalInfo;
  hero: { btnPrimary: string; footerCta: string };
  contact: { instagram: string; telefone: string; endereco: string; whatsapp: string };
  categories: Record<string, CategoryMeta>;
  lanches: MenuItem[];
  porcoes: MenuItem[];
  executivos: MenuItem[];
  alacarte: MenuItem[];
  bebidas: BebidaItem[];
}

export type ItemCategory = "lanches" | "porcoes" | "executivos" | "alacarte";

const STORAGE_KEY = "bixiga-menu-v2";
const JSON_URL = "/cardapio.json";
const API_URL = "/api/cardapio";

function isSiteData(value: unknown): value is SiteData {
  if (!value || typeof value !== "object") return false;
  const d = value as SiteData;
  return Boolean(
    d.institutional &&
      d.hero &&
      d.contact &&
      d.categories &&
      Array.isArray(d.lanches) &&
      Array.isArray(d.bebidas),
  );
}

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
    /* fallback */
  }

  throw new Error("Não foi possível carregar o cardápio.");
}

export function saveMenuData(data: SiteData, options?: { syncJson?: boolean }) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (options?.syncJson !== false) {
    syncMenuJsonFile(data);
  }
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;

export function syncMenuJsonFile(data: SiteData) {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data, null, 2),
    }).catch(() => {});
  }, 400);
}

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
