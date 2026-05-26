/**
 * Hamburgueria do Bixiga — Cardápio Online com Modo Edição
 *
 * SEGURANÇA: O login abaixo é apenas para protótipo/front-end.
 * Para uso real em produção, use autenticação segura com backend, Supabase ou Firebase.
 */

import { useState, useEffect, useRef, ReactNode, createContext, useContext } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logo from "@/imports/logo_bixiga_fundo_transparente.png";
import {
  Instagram, Phone, MapPin, Menu, X, Download, Leaf,
  Utensils, Tag, Flame, Star, Droplets, Beer,
  Pencil, Trash2, Copy, Save, LogOut, RotateCcw, Upload, Plus, Lock, CheckCircle,
} from "lucide-react";

// ============================================================
// CREDENCIAIS ADMIN — edite aqui o usuário e a senha
// ============================================================
// ⚠ Login apenas para protótipo. Em produção, usar Supabase / Firebase / backend seguro.
const ADMIN_USER = "admin";
const ADMIN_PASS = "bixiga123";

// ============================================================
// TIPOS
// ============================================================
type SectionColor = "red" | "orange" | "green" | "yellow";
type LancheItem  = { name: string; description: string; preco: string; combo: string };
type SimpleItem  = { name: string; description: string; preco: string };
type CervejaItem = { name: string; long: string; seiscentos: string };
type CategoryMeta = { title: string; subtitle: string; color: SectionColor };

interface SiteData {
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

// ============================================================
// DADOS ORIGINAIS — edite nomes, descrições e preços aqui
// ============================================================
const DEFAULT_DATA: SiteData = {
  hero: {
    tagline: "Sabor de rua, brilho de neon e hambúrguer de verdade.",
    btnPrimary: "Ver cardápio",
    btnSecondary: "Baixar cardápio em PDF",
    footerCta: "Peça agora seu lanche no Bixiga",
  },
  contact: {
    instagram: "@hambdobixiga",
    telefone: "11 91216-0250",
    endereco: "Rua Francisca Miquelina, 79",
  },
  categories: {
    lanches:   { title: "Lanches",        subtitle: "Carnes artesanais, frango e cachorro-quente feitos com ingredientes selecionados", color: "red"    },
    veganos:   { title: "Opções Veganas", subtitle: "Proteínas 100% vegetais, pão e maionese veganos — sem abrir mão do sabor",        color: "green"  },
    adicionais:{ title: "Adicionais",     subtitle: "",                                                                                 color: "orange" },
    porcoes:   { title: "Porções",        subtitle: "Para compartilhar ou matar aquela fome extra",                                    color: "yellow" },
    sobremesas:{ title: "Sobremesa",      subtitle: "",                                                                                 color: "orange" },
    bebidas:   { title: "Bebidas",        subtitle: "Refrescantes para acompanhar seu lanche",                                         color: "red"    },
    cervejas:  { title: "Cervejas",       subtitle: "Long neck e 600ml — para brindar com estilo",                                     color: "yellow" },
  },
  lanches: [
    { name: "Pça da Bandeira — Março",        description: "Hambúrguer de linguiça toscana 110g, pão brioche, maionese da casa, queijo mussarela e vinagrete.",                          preco: "R$ 27,90", combo: "R$ 39,90" },
    { name: "Bixiga — X Duplo",               description: "2 carnes 110g, pão com gergelim, maionese da casa, queijo prato, alface, tomate e cebola roxa.",                            preco: "R$ 43,00", combo: "R$ 55,00" },
    { name: "Bela Vista — X Bacovo",          description: "Carne 110g, pão australiano, maionese da casa, queijo prato, bacon, ovo frito, alface e tomate.",                           preco: "R$ 32,90", combo: "R$ 45,90" },
    { name: "Genebra — X Salada",             description: "Carne 110g, pão brioche, maionese da casa, queijo cheddar cremoso, picles, alface, tomate e cebola roxa.",                  preco: "R$ 30,50", combo: "R$ 42,50" },
    { name: "Francisca Miquelina — X Bacon",  description: "Carne 110g, pão brioche, maionese da casa, queijo prato, bacon, alface e tomate.",                                          preco: "R$ 31,50", combo: "R$ 43,50" },
    { name: "Rua Japurá — Cebola ao Shoyo",   description: "Carne 110g, pão australiano, maionese da casa, queijo cheddar, bacon e cebola ao molho shoyo.",                             preco: "R$ 36,99", combo: "R$ 47,90" },
    { name: "Humaítá — Chicken Salada",       description: "Frango 110g, pão brioche, maionese da casa, queijo prato, alface, tomate, picles e cebola roxa.",                           preco: "R$ 29,90", combo: "R$ 41,90" },
    { name: "Dog Itororó — X Bacon Salada",   description: "2 salsichas, pão australiano, maionese da casa, batata palha, cheddar cremoso, bacon, alface e tomate.",                    preco: "R$ 25,90", combo: "R$ 37,90" },
  ],
  veganos: [
    { name: "Av. 9 de Julho — Jaca Salada",      description: "Hambúrguer de jaca 100g, pão vegano, maionese vegana, alface, tomate, cebola roxa e picles.",           preco: "R$ 31,99", combo: "R$ 43,90" },
    { name: "Rua Sto Antônio — Grão de Bico",    description: "Hambúrguer de grão-de-bico 100g, pão vegano, maionese vegana, alface, tomate e molho rosé.",            preco: "R$ 30,99", combo: "R$ 42,99" },
    { name: "Teatro Oficina — Taioba Empanada",  description: "Taioba empanada 110g, pão vegano, maionese vegana, alface e tomate.",                                    preco: "R$ 34,50", combo: "R$ 46,99" },
  ],
  adicionais: [
    { name: "Carne / Frango / Vegana", description: "", preco: "R$ 7,00"  },
    { name: "Maionese alho / vegana",  description: "", preco: "R$ 3,00"  },
    { name: "Queijo / Ovo / Bacon",    description: "", preco: "R$ 3,50"  },
  ],
  porcoes: [
    { name: "Batata frita 200g",                    description: "",                                   preco: "R$ 12,99" },
    { name: "Batata frita 200g + cheddar e bacon",  description: "",                                   preco: "R$ 17,99" },
    { name: "Mussarela empanada 200g",              description: "",                                   preco: "R$ 22,99" },
    { name: "Mini salgados fritos 12 un.",          description: "coxinha de frango / bolinho de queijo", preco: "R$ 17,50" },
  ],
  sobremesas: [
    { name: "Sorvete cremoso 3 bolas", description: "Sabores: Morango, creme ou chocolate", preco: "R$ 10,50" },
  ],
  bebidas: [
    { name: "Água com / sem gás",  description: "", preco: "R$ 5,00" },
    { name: "Refrigerante 350ml",  description: "", preco: "R$ 8,00" },
    { name: "KS 290ml",            description: "", preco: "R$ 6,00" },
    { name: "Suco Del Valle",      description: "", preco: "R$ 7,00" },
  ],
  cervejas: [
    { name: "Original",  long: "R$ 9,90",  seiscentos: "R$ 17,00" },
    { name: "Heineken",  long: "R$ 12,50", seiscentos: "R$ 20,50" },
  ],
};

// ============================================================
// LOCALSTORAGE — persistência de dados
// ============================================================
const STORAGE_KEY = "bixiga-menu-v1";

/** Salva o cardápio no localStorage do navegador. */
function saveMenuData(data: SiteData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/** Carrega o cardápio salvo, ou retorna os dados originais. */
function loadMenuData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as SiteData;
  } catch {}
  return DEFAULT_DATA;
}

/** Remove o cardápio salvo e restaura os dados originais. */
function resetMenuData() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * renderMenu() — em React, a re-renderização é automática via atualização de estado.
 * Esta função existe como ponto de referência conceitual; não precisa ser chamada manualmente.
 */
function renderMenu() { /* React re-renders automatically on state change */ }
void renderMenu;

// ============================================================
// CONTEXT DE EDIÇÃO
// ============================================================
interface EditCtxType {
  editMode: boolean;
  siteData: SiteData;
  showToast: (msg: string) => void;
  updateHero:     (field: string, val: string) => void;
  updateContact:  (field: string, val: string) => void;
  updateCategory: (cat: string, field: string, val: string) => void;
  updateItem:     (cat: string, idx: number, field: string, val: string) => void;
  addItem:        (cat: string) => void;
  removeItem:     (cat: string, idx: number) => void;
  duplicateItem:  (cat: string, idx: number) => void;
}

const EditCtx = createContext<EditCtxType>({
  editMode: false, siteData: DEFAULT_DATA,
  showToast: () => {}, updateHero: () => {}, updateContact: () => {},
  updateCategory: () => {}, updateItem: () => {}, addItem: () => {},
  removeItem: () => {}, duplicateItem: () => {},
});

// ============================================================
// CORES
// ============================================================
const C: Record<SectionColor | "bg" | "card" | "cream", string> = {
  red: "#FF2A1F", orange: "#FF9F1C", yellow: "#FFC83D", green: "#39FF14",
  cream: "#FFF3CF", bg: "#050505", card: "#0D0B09",
};
const COLOR_MAP: Record<SectionColor, string> = { red: C.red, orange: C.orange, yellow: C.yellow, green: C.green };
const navLinks = [
  { label: "Lanches",    href: "#lanches"    },
  { label: "Veganos",    href: "#veganos"    },
  { label: "Adicionais", href: "#adicionais" },
  { label: "Porções",    href: "#porcoes"    },
  { label: "Sobremesa",  href: "#sobremesa"  },
  { label: "Bebidas",    href: "#bebidas"    },
  { label: "Cervejas",   href: "#cervejas"   },
  { label: "Contato",    href: "#contato"    },
];

// ============================================================
// GLOBAL CSS
// ============================================================
const globalStyles = `
  html { scroll-behavior: smooth; }
  .font-anton  { font-family: 'Anton', sans-serif; }
  .font-barlow { font-family: 'Barlow', sans-serif; }

  /* ---- Cards ---- */
  .menu-card {
    background: linear-gradient(145deg, #100C09, #0A0706);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    position: relative;
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
  }
  .menu-card:hover { transform: translateY(-4px); border-color: rgba(255,159,28,0.35); box-shadow: 0 8px 32px rgba(0,0,0,0.5); }

  .vegan-card {
    background: linear-gradient(145deg, #090F09, #070B07);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    position: relative;
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
  }
  .vegan-card:hover { transform: translateY(-4px); border-color: rgba(57,255,20,0.3); box-shadow: 0 8px 32px rgba(0,0,0,0.5); }

  .simple-card {
    background: linear-gradient(145deg, #100C09, #0A0706);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px;
    position: relative;
    transition: transform 0.22s ease, border-color 0.22s ease;
  }
  .simple-card:hover { transform: translateY(-2px); border-color: rgba(255,159,28,0.3); }

  /* ---- Price chips ---- */
  .chip-yellow  { display:inline-flex;align-items:center;background:rgba(255,200,61,0.1);border:1px solid rgba(255,200,61,0.35);color:#FFC83D;border-radius:999px;padding:3px 12px;font-family:'Anton',sans-serif;font-size:1.1rem;letter-spacing:0.03em; }
  .chip-orange  { display:inline-flex;align-items:center;background:rgba(255,159,28,0.12);border:1px solid rgba(255,159,28,0.4);color:#FF9F1C;border-radius:999px;padding:3px 12px;font-family:'Anton',sans-serif;font-size:1.15rem;letter-spacing:0.03em; }
  .chip-green   { display:inline-flex;align-items:center;background:rgba(57,255,20,0.1);border:1px solid rgba(57,255,20,0.35);color:#39FF14;border-radius:999px;padding:3px 12px;font-family:'Anton',sans-serif;font-size:1.1rem;letter-spacing:0.03em; }
  .chip-green-lg{ display:inline-flex;align-items:center;background:rgba(57,255,20,0.1);border:1px solid rgba(57,255,20,0.4);color:#39FF14;border-radius:999px;padding:3px 14px;font-family:'Anton',sans-serif;font-size:1.15rem;letter-spacing:0.03em; }

  /* ---- Badges ---- */
  .badge-combo  { display:inline-flex;align-items:center;gap:4px;font-family:'Barlow',sans-serif;font-size:0.68rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;background:rgba(255,42,31,0.1);border:1px solid rgba(255,42,31,0.28);color:rgba(255,159,28,0.9);border-radius:999px;padding:3px 10px; }
  .badge-vegan  { display:inline-flex;align-items:center;gap:4px;font-family:'Barlow',sans-serif;font-size:0.68rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;background:rgba(57,255,20,0.1);border:1px solid rgba(57,255,20,0.35);color:#39FF14;border-radius:999px;padding:3px 10px; }

  /* ---- Buttons ---- */
  .btn-primary  { display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#FF2A1F;border:2px solid #FF2A1F;color:#fff;font-family:'Anton',sans-serif;letter-spacing:0.08em;padding:13px 30px;font-size:1rem;border-radius:8px;box-shadow:0 4px 20px rgba(255,42,31,0.35);transition:all 0.25s ease;cursor:pointer;text-decoration:none; }
  .btn-primary:hover { background:#e8241a;box-shadow:0 6px 28px rgba(255,42,31,0.5);transform:translateY(-1px);color:#fff; }
  .btn-secondary{ display:inline-flex;align-items:center;justify-content:center;gap:8px;background:transparent;border:2px solid #FF9F1C;color:#FF9F1C;font-family:'Anton',sans-serif;letter-spacing:0.08em;padding:13px 30px;font-size:1rem;border-radius:8px;transition:all 0.25s ease;cursor:pointer; }
  .btn-secondary:hover { background:rgba(255,159,28,0.1);box-shadow:0 4px 20px rgba(255,159,28,0.2);transform:translateY(-1px); }

  /* ---- Nav ---- */
  .nav-anchor { color:rgba(255,243,207,0.5);font-family:'Barlow',sans-serif;font-weight:600;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;text-decoration:none;padding:4px 2px;border-bottom:1px solid transparent;transition:color 0.2s,border-color 0.2s;white-space:nowrap; }
  .nav-anchor:hover { color:#FF9F1C;border-bottom-color:rgba(255,159,28,0.45); }

  /* ---- Section divider ---- */
  .divider-section { height:1px;background:linear-gradient(to right,transparent,rgba(255,42,31,0.3),rgba(255,159,28,0.3),transparent); }

  /* ---- Beer table ---- */
  .beer-row { border-bottom:1px solid rgba(255,255,255,0.05);transition:background 0.2s; }
  .beer-row:last-child { border-bottom:none; }
  .beer-row:hover { background:rgba(255,200,61,0.04); }

  /* ---- Animations ---- */
  @keyframes float-logo { 0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)} }
  .float-logo { animation:float-logo 6s ease-in-out infinite; }
  @keyframes pulse-ring { 0%,100%{opacity:.4;transform:scale(1)}50%{opacity:.65;transform:scale(1.04)} }
  .pulse-ring { animation:pulse-ring 4s ease-in-out infinite; }
  @keyframes fadeInUp { from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)} }
  .fade-in { animation:fadeInUp 0.5s ease both; }

  /* ---- Scrollbar ---- */
  ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:rgba(255,42,31,0.25);border-radius:2px} ::-webkit-scrollbar-thumb:hover{background:rgba(255,42,31,0.4)}
  a:focus-visible,button:focus-visible{outline:2px solid #FF9F1C;outline-offset:3px;border-radius:4px}

  /* ================================================================
     MODO EDIÇÃO
  ================================================================ */
  /* Admin bar */
  .admin-bar { position:sticky;top:0;z-index:60;background:rgba(8,4,2,0.98);border-bottom:1px solid rgba(255,159,28,0.28);backdrop-filter:blur(12px);padding:8px 0; }
  .admin-btn  { display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:rgba(255,243,207,0.65);font-family:'Barlow',sans-serif;font-size:0.72rem;font-weight:600;letter-spacing:0.06em;padding:6px 10px;border-radius:6px;cursor:pointer;transition:all 0.15s;white-space:nowrap; }
  .admin-btn:hover  { background:rgba(255,255,255,0.1);color:#FFF3CF;border-color:rgba(255,255,255,0.2); }
  .admin-btn.green  { border-color:rgba(57,255,20,0.3);color:rgba(57,255,20,0.8); }
  .admin-btn.green:hover { background:rgba(57,255,20,0.1);border-color:rgba(57,255,20,0.5);color:#39FF14; }
  .admin-btn.warn   { border-color:rgba(255,42,31,0.3);color:rgba(255,42,31,0.8); }
  .admin-btn.warn:hover  { background:rgba(255,42,31,0.1);border-color:rgba(255,42,31,0.5);color:#FF2A1F; }

  /* Inline editable field */
  .editable-hover { cursor:pointer;border-radius:3px;outline:1px dashed transparent;transition:outline-color 0.15s,background 0.15s; }
  .editable-hover:hover { outline-color:rgba(255,159,28,0.45);background:rgba(255,159,28,0.07); }
  .edit-pencil { display:inline-flex;vertical-align:middle;margin-left:3px;opacity:0;color:rgba(255,159,28,0.7);transition:opacity 0.15s; }
  .editable-hover:hover .edit-pencil { opacity:1; }

  /* Editable input */
  .editable-input { background:rgba(255,159,28,0.08);border:1px solid rgba(255,159,28,0.5);border-radius:4px;color:inherit;font:inherit;padding:2px 8px;outline:none;width:100%;display:block; }
  .editable-input:focus { border-color:#FF9F1C;box-shadow:0 0 0 2px rgba(255,159,28,0.14); }
  textarea.editable-input { resize:vertical;min-height:66px; }

  /* Auth input */
  .auth-input { background:rgba(255,255,255,0.05);border:1px solid rgba(255,159,28,0.25);border-radius:8px;color:#FFF3CF;font-family:'Barlow',sans-serif;font-size:0.9rem;padding:10px 14px;outline:none;transition:border-color 0.2s;width:100%; }
  .auth-input:focus { border-color:rgba(255,159,28,0.5);background:rgba(255,255,255,0.07); }
  .auth-input::placeholder { color:rgba(255,243,207,0.3); }

  /* Card actions overlay */
  .card-actions { position:absolute;top:8px;right:8px;display:flex;gap:4px;opacity:0;transition:opacity 0.2s;z-index:5; }
  .menu-card:hover .card-actions,
  .vegan-card:hover .card-actions,
  .simple-card:hover .card-actions { opacity:1; }
  .card-action-btn { padding:5px;border-radius:5px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.1);color:rgba(255,243,207,0.6);cursor:pointer;transition:all 0.15s;display:flex;align-items:center;justify-content:center; }
  .card-action-btn:hover { background:rgba(255,159,28,0.15);border-color:rgba(255,159,28,0.4);color:#FF9F1C; }
  .card-action-btn.del:hover { background:rgba(255,42,31,0.15);border-color:rgba(255,42,31,0.4);color:#FF2A1F; }

  /* Add item button */
  .add-item-btn { display:flex;align-items:center;justify-content:center;gap:6px;background:rgba(255,159,28,0.07);border:1px dashed rgba(255,159,28,0.3);color:rgba(255,159,28,0.65);font-family:'Barlow',sans-serif;font-size:0.8rem;font-weight:600;letter-spacing:0.06em;padding:10px 16px;border-radius:10px;cursor:pointer;transition:all 0.2s;width:100%; }
  .add-item-btn:hover { background:rgba(255,159,28,0.13);border-color:rgba(255,159,28,0.5);color:#FF9F1C; }

  /* Color picker dots */
  .color-dot { width:13px;height:13px;border-radius:50%;cursor:pointer;padding:0;border:1.5px solid transparent;transition:border-color 0.15s,transform 0.15s; }
  .color-dot:hover { transform:scale(1.2); }
  .color-dot.active { border-color:#fff; }

  /* Modal */
  .modal-overlay { position:fixed;inset:0;z-index:200;background:rgba(0,0,0,0.82);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center; }

  /* Toast */
  .toast-bar { position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:300;background:rgba(10,8,5,0.96);border:1px solid rgba(57,255,20,0.4);color:#39FF14;font-family:'Barlow',sans-serif;font-size:0.82rem;font-weight:600;padding:8px 18px;border-radius:999px;display:flex;align-items:center;gap:6px;white-space:nowrap;animation:fadeInUp 0.25s ease; }

  /* ---- Print ---- */
  @media print {
    body { background:#fff !important;color:#111 !important; }
    .no-print,.admin-bar,.card-actions,.add-item-btn,.edit-pencil,.editable-hover .edit-pencil,.modal-overlay { display:none !important; }
    #hero-section { display:none !important; }
    .neon-bg { display:none !important; }
    .menu-card,.vegan-card,.simple-card { background:#fff !important;border:1px solid #ddd !important;box-shadow:none !important;transform:none !important;break-inside:avoid; }
    .chip-yellow,.chip-orange,.chip-green,.chip-green-lg { background:transparent !important;border-color:#ccc !important;color:#111 !important; }
    .badge-combo,.badge-vegan { background:transparent !important;border-color:#ccc !important;color:#444 !important; }
    h2,h3,p,span,a { color:#111 !important;text-shadow:none !important; }
    .divider-section { background:#ddd !important; }
    footer { background:#f8f8f8 !important;color:#111 !important; }
    section { page-break-inside:avoid; }
  }
`;

// ============================================================
// FADE-IN ON SCROLL
// ============================================================
function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(18px)", transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

// ============================================================
// DECORATIVE BACKGROUND
// ============================================================
function NeonBg() {
  return (
    <div className="neon-bg fixed inset-0 overflow-hidden pointer-events-none z-0">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#fff" strokeWidth="0.3"/>
          </pattern>
          <pattern id="sesame" width="28" height="28" patternUnits="userSpaceOnUse">
            <ellipse cx="6"  cy="6"  rx="2.5" ry="1.3" fill="none" stroke="#FFC83D" strokeWidth="0.6" transform="rotate(-30 6 6)"/>
            <ellipse cx="20" cy="18" rx="2.5" ry="1.3" fill="none" stroke="#FFC83D" strokeWidth="0.6" transform="rotate(20 20 18)"/>
          </pattern>
          <radialGradient id="gHero"   cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FF2A1F" stopOpacity="0.1"/><stop offset="100%" stopColor="#FF2A1F" stopOpacity="0"/></radialGradient>
          <radialGradient id="gOrange" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.08"/><stop offset="100%" stopColor="#FF9F1C" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" opacity="0.04"/>
        <rect x="0"   y="0"   width="180" height="180" fill="url(#sesame)" opacity="0.11"/>
        <rect x="calc(100% - 180px)" y="calc(100% - 180px)" width="180" height="180" fill="url(#sesame)" opacity="0.09"/>
        {/* Burger */}
        <g transform="translate(60,80)" opacity="0.065" stroke="#FF9F1C" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -38 0 Q -38 -26 0 -28 Q 38 -26 38 0 Z"/>
          <ellipse cx="-10" cy="-14" rx="4" ry="1.8" transform="rotate(-25 -10 -14)"/>
          <ellipse cx="6"   cy="-20" rx="4" ry="1.8" transform="rotate(10 6 -20)"/>
          <ellipse cx="20"  cy="-12" rx="4" ry="1.8" transform="rotate(-15 20 -12)"/>
          <path d="M -36 4 Q -24 0 -12 6 Q 0 12 12 6 Q 24 0 36 4"/>
          <rect x="-32" y="10" width="64" height="10" rx="4"/>
          <path d="M -20 20 L -20 26 Q -20 30 -16 30 L 16 30 Q 20 30 20 26 L 20 20"/>
          <path d="M -36 32 Q 0 44 36 32"/>
        </g>
        {/* Flame */}
        <g transform="translate(calc(100% - 80px),120)" opacity="0.06" stroke="#FF2A1F" fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M 0 30 C -18 20 -15 4 -3 -4 C -12 -10 -6 -22 2 -30 C 0 -18 10 -12 12 -4 C 20 -16 14 -26 16 -34 C 26 -18 22 -2 14 8 C 22 2 24 14 18 22 C 13 30 5 34 0 30 Z"/>
        </g>
        {/* Fries */}
        <g transform="translate(40,55%)" opacity="0.06" stroke="#FFC83D" fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M -22 28 L -18 -8 L 18 -8 L 22 28 Z"/>
          <line x1="-22" y1="6" x2="22" y2="6"/>
          <line x1="-10" y1="-8" x2="-12" y2="-36"/><line x1="0" y1="-8" x2="0" y2="-42"/><line x1="10" y1="-8" x2="12" y2="-36"/>
          <line x1="-18" y1="-8" x2="-22" y2="-30"/><line x1="18" y1="-8" x2="22" y2="-30"/>
        </g>
        {/* Cup */}
        <g transform="translate(calc(100% - 55px),50%)" opacity="0.055" stroke="#FF9F1C" fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M -18 -22 L 18 -22 L 14 22 L -14 22 Z"/>
          <path d="M -20 -22 Q 0 -28 20 -22"/>
          <line x1="6" y1="-22" x2="14" y2="-50"/>
          <circle cx="-6" cy="-4" r="2.5"/><circle cx="4" cy="4" r="1.8"/><circle cx="-2" cy="10" r="2"/>
        </g>
        {/* Star */}
        <g transform="translate(80,calc(100% - 100px))" opacity="0.07" stroke="#FFC83D" fill="none" strokeWidth="1.2">
          <polygon points="0,-18 5,-6 18,-6 8,2 12,16 0,8 -12,16 -8,2 -18,-6 -5,-6"/>
        </g>
        {/* Cheese waves */}
        <g transform="translate(calc(100% - 70px),calc(100% - 120px))" opacity="0.06" stroke="#FF9F1C" fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M -30 -10 Q -20 -24 -10 -10 Q 0 4 10 -10 Q 20 -24 30 -10"/>
          <path d="M -30 4  Q -20 -10 -10 4  Q 0 18 10 4  Q 20 -10 30 4"/>
        </g>
        <ellipse cx="50%"  cy="14%"  rx="260" ry="220" fill="url(#gHero)"/>
        <ellipse cx="80%"  cy="70%"  rx="220" ry="180" fill="url(#gOrange)"/>
      </svg>
    </div>
  );
}

// ============================================================
// EDIT COMPONENTS
// ============================================================

/** Torna qualquer texto editável inline quando o modo edição está ativo. */
function EditableText({ value, onChange, multiline = false }: {
  value: string; onChange: (v: string) => void; multiline?: boolean;
}) {
  const { editMode, showToast } = useContext(EditCtx);
  const [editing, setEditing] = useState(false);
  const commit = (v: string) => { onChange(v.trim() || value); setEditing(false); showToast("Alteração salva"); };
  if (!editMode) return <>{value}</>;
  if (editing) {
    if (multiline) return <textarea className="editable-input" defaultValue={value} autoFocus rows={3} onBlur={e => commit(e.target.value)} />;
    return <input className="editable-input" defaultValue={value} autoFocus onBlur={e => commit(e.target.value)} onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} />;
  }
  return <span className="editable-hover" onClick={() => setEditing(true)}>{value}<span className="edit-pencil"><Pencil size={9}/></span></span>;
}

/** Chip de preço editável. */
function EditableChip({ value, onChange, chipClass }: { value: string; onChange: (v: string) => void; chipClass: string }) {
  const { editMode, showToast } = useContext(EditCtx);
  const [editing, setEditing] = useState(false);
  if (!editMode) return <span className={chipClass}>{value}</span>;
  if (editing) {
    return <input className={chipClass} style={{ border: "1px solid currentColor", background: "rgba(0,0,0,0.3)", outline: "none", minWidth: 88, cursor: "text", borderRadius: 999 }} defaultValue={value} autoFocus size={8}
      onBlur={e => { onChange(e.target.value); setEditing(false); showToast("Alteração salva"); }}
      onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
    />;
  }
  return <span className={`${chipClass} editable-hover`} style={{ cursor: "pointer" }} onClick={() => setEditing(true)}>{value}<span className="edit-pencil"><Pencil size={9}/></span></span>;
}

/** Botões de ação no canto de cada card (duplicar / remover). */
function CardActions({ onDuplicate, onDelete }: { onDuplicate: () => void; onDelete: () => void }) {
  const { editMode } = useContext(EditCtx);
  if (!editMode) return null;
  return (
    <div className="card-actions no-print">
      <button onClick={onDuplicate} className="card-action-btn" title="Duplicar"><Copy size={12}/></button>
      <button onClick={() => { if (confirm("Remover este item do cardápio?")) onDelete(); }} className="card-action-btn del" title="Remover"><Trash2 size={12}/></button>
    </div>
  );
}

/** Botão "+ Adicionar item" visível apenas no modo edição. */
function AddItemBtn({ cat }: { cat: string }) {
  const { editMode, addItem } = useContext(EditCtx);
  if (!editMode) return null;
  return <button onClick={() => addItem(cat)} className="add-item-btn no-print"><Plus size={14}/>Adicionar item</button>;
}

/** Seletor de cor da categoria. */
function CategoryColorPicker({ cat, current }: { cat: string; current: SectionColor }) {
  const { editMode, updateCategory } = useContext(EditCtx);
  if (!editMode) return null;
  const colors: SectionColor[] = ["red", "orange", "yellow", "green"];
  return (
    <div className="flex items-center gap-1 ml-2 no-print">
      {colors.map(c => (
        <button key={c} className={`color-dot ${current === c ? "active" : ""}`} style={{ background: COLOR_MAP[c] }} onClick={() => updateCategory(cat, "color", c)} title={c} />
      ))}
    </div>
  );
}

// ============================================================
// ADMIN BAR
// ============================================================
function AdminBar({ onSave, onExit, onRestore, onExport, onImport, onPrint }: {
  onSave: () => void; onExit: () => void; onRestore: () => void;
  onExport: () => void; onImport: () => void; onPrint: () => void;
}) {
  return (
    <div className="admin-bar no-print">
      <div className="max-w-7xl mx-auto px-3 md:px-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-shrink-0">
          <Pencil size={14} style={{ color: "#FF9F1C" }}/>
          <span className="font-barlow text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(255,159,28,0.85)" }}>
            <span className="hidden sm:inline">Modo Edição Ativo</span>
            <span className="sm:hidden">Editando</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto flex-shrink-0">
          <button onClick={onSave}    className="admin-btn green"><Save size={13}/><span className="hidden sm:inline">Salvar</span></button>
          <button onClick={onPrint}   className="admin-btn"><Download size={13}/><span className="hidden sm:inline">Baixar PDF</span></button>
          <button onClick={onExport}  className="admin-btn"><Upload size={13}/><span className="hidden sm:inline">Exportar</span></button>
          <button onClick={onImport}  className="admin-btn"><Upload size={13} style={{ transform: "rotate(180deg)" }}/><span className="hidden sm:inline">Importar</span></button>
          <button onClick={onRestore} className="admin-btn warn"><RotateCcw size={13}/><span className="hidden sm:inline">Restaurar</span></button>
          <button onClick={onExit}    className="admin-btn"><LogOut size={13}/><span className="hidden sm:inline">Sair</span></button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LOGIN MODAL
// ============================================================
function LoginModal({ onLogin, onClose }: { onLogin: (u: string, p: string) => void; onClose: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err,  setErr]  = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === ADMIN_USER && pass === ADMIN_PASS) { onLogin(user, pass); }
    else { setErr(true); setTimeout(() => setErr(false), 2200); }
  };
  return (
    <div className="modal-overlay no-print" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0A0706", border: "1px solid rgba(255,159,28,0.3)", borderRadius: 16, padding: "32px 28px", width: "100%", maxWidth: 360, margin: "0 16px" }}>
        <div className="flex items-center gap-3 mb-2">
          <Lock size={20} style={{ color: "#FF9F1C" }}/>
          <h2 className="font-anton text-xl tracking-wide" style={{ color: "#FF9F1C" }}>Entrar como Admin</h2>
        </div>
        <p className="font-barlow text-xs mb-5" style={{ color: "rgba(255,243,207,0.3)", fontStyle: "italic" }}>
          Login apenas para protótipo. Em produção, use Supabase ou Firebase.
        </p>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input type="text"     placeholder="Usuário" value={user} onChange={e => setUser(e.target.value)} className="auth-input" autoComplete="username"/>
          <input type="password" placeholder="Senha"   value={pass} onChange={e => setPass(e.target.value)} className="auth-input" autoComplete="current-password"/>
          {err && <p className="font-barlow text-xs text-center" style={{ color: "#FF2A1F" }}>Usuário ou senha incorretos.</p>}
          <button type="submit" className="btn-primary mt-1"><Lock size={14}/>Entrar</button>
        </form>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,243,207,0.3)", fontFamily: "'Barlow',sans-serif", fontSize: "0.78rem", width: "100%", marginTop: 12, textAlign: "center" }}>Cancelar</button>
      </div>
    </div>
  );
}

// ============================================================
// NAVIGATION
// ============================================================
function Nav({ onEditClick, editMode }: { onEditClick: () => void; editMode: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="no-print sticky top-0 z-50" style={{ background: "rgba(5,5,5,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,42,31,0.18)" }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="hidden md:flex items-center justify-between py-3">
          <div className="flex items-center gap-5 flex-wrap">
            {navLinks.map(l => <a key={l.href} href={l.href} className="nav-anchor">{l.label}</a>)}
          </div>
          {!editMode && (
            <button onClick={onEditClick}
              style={{ background: "rgba(255,159,28,0.07)", border: "1px solid rgba(255,159,28,0.3)", color: "rgba(255,159,28,0.75)", fontFamily: "'Barlow',sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.1em", padding: "6px 14px", borderRadius: 999, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s", flexShrink: 0 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,159,28,0.55)"; (e.currentTarget as HTMLElement).style.color = "#FF9F1C"; (e.currentTarget as HTMLElement).style.background = "rgba(255,159,28,0.13)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,159,28,0.3)";  (e.currentTarget as HTMLElement).style.color = "rgba(255,159,28,0.75)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,159,28,0.07)"; }}
            >
              <Pencil size={12}/>EDITAR CARDÁPIO
            </button>
          )}
        </div>
        <div className="md:hidden flex items-center justify-between py-3">
          <span className="font-anton text-xs tracking-widest" style={{ color: C.orange }}>HAMBURGUERIA DO BIXIGA</span>
          <button onClick={() => setOpen(!open)} style={{ color: C.cream }} aria-label="Menu">{open ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-1">
            {navLinks.map(l => <a key={l.href} href={l.href} className="nav-anchor py-2.5 border-b" style={{ borderBottomColor: "rgba(255,255,255,0.05)" }} onClick={() => setOpen(false)}>{l.label}</a>)}
            {!editMode && (
              <button onClick={() => { setOpen(false); onEditClick(); }}
                className="nav-anchor py-2.5 mt-1 flex items-center gap-2"
                style={{ color: "rgba(255,159,28,0.8)", background: "rgba(255,159,28,0.06)", border: "1px solid rgba(255,159,28,0.2)", borderRadius: 8, padding: "10px 12px", fontFamily: "'Barlow',sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", width: "100%", textAlign: "left" }}
              >
                <Pencil size={13}/>EDITAR CARDÁPIO
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  const { siteData, editMode, updateHero, updateContact } = useContext(EditCtx);
  const { hero, contact } = siteData;
  return (
    <section id="hero-section" className="no-print relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center">
      <div className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 pointer-events-none pulse-ring"
        style={{ width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,42,31,0.14) 0%,rgba(255,159,28,0.07) 40%,transparent 70%)", filter: "blur(20px)" }}/>
      <div className="relative mb-2 float-logo">
        <ImageWithFallback src={logo} alt="Hamburgueria do Bixiga" className="w-56 h-56 md:w-80 md:h-80 object-contain mx-auto"/>
      </div>
      <p className="font-barlow text-base md:text-lg max-w-sm md:max-w-md mt-1 mb-8 leading-relaxed" style={{ color: "rgba(255,243,207,0.6)", fontStyle: "italic" }}>
        <EditableText value={hero.tagline} onChange={v => updateHero("tagline", v)} />
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-10 font-barlow text-sm">
        <span className="flex items-center gap-2" style={{ color: C.orange }}>
          <Instagram size={14}/><EditableText value={contact.instagram} onChange={v => updateContact("instagram", v)} />
        </span>
        <span className="hidden sm:block w-px h-4" style={{ background: "rgba(255,243,207,0.15)" }}/>
        <span className="flex items-center gap-2" style={{ color: "rgba(255,243,207,0.6)" }}>
          <Phone size={14}/><EditableText value={contact.telefone} onChange={v => updateContact("telefone", v)} />
        </span>
        <span className="hidden sm:block w-px h-4" style={{ background: "rgba(255,243,207,0.15)" }}/>
        <span className="flex items-center gap-2" style={{ color: "rgba(255,243,207,0.6)" }}>
          <MapPin size={14}/><EditableText value={contact.endereco} onChange={v => updateContact("endereco", v)} />
        </span>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        {editMode ? (
          <div className="btn-primary" style={{ cursor: "default" }}>
            <EditableText value={hero.btnPrimary} onChange={v => updateHero("btnPrimary", v)} />
          </div>
        ) : (
          <a href="#lanches" className="btn-primary">{hero.btnPrimary}</a>
        )}
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1" style={{ color: "rgba(255,243,207,0.25)" }}>
        <span className="font-barlow text-xs tracking-widest uppercase">Rolar</span>
        <div className="w-px h-8" style={{ background: "linear-gradient(to bottom,rgba(255,159,28,0.35),transparent)" }}/>
      </div>
    </section>
  );
}

// ============================================================
// SECTION HEADER
// ============================================================
function SectionHeader({ catKey, icon }: { catKey: string; icon: ReactNode }) {
  const { siteData, updateCategory } = useContext(EditCtx);
  const cat = siteData.categories[catKey];
  const clr = COLOR_MAP[cat.color];
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-2">
        <span style={{ color: clr }}>{icon}</span>
        <h2 className="font-anton text-3xl md:text-4xl tracking-wide" style={{ color: clr }}>
          <EditableText value={cat.title} onChange={v => updateCategory(catKey, "title", v)} />
        </h2>
        <CategoryColorPicker cat={catKey} current={cat.color} />
      </div>
      {(cat.subtitle || true) && (
        <p className="font-barlow text-sm ml-9" style={{ color: "rgba(255,243,207,0.45)" }}>
          <EditableText value={cat.subtitle} onChange={v => updateCategory(catKey, "subtitle", v)} />
        </p>
      )}
      <div className="divider-section mt-4"/>
    </div>
  );
}

// ============================================================
// LANCHE CARD
// ============================================================
function LancheCard({ item, idx, delay = 0 }: { item: LancheItem; idx: number; delay?: number }) {
  const { updateItem, removeItem, duplicateItem } = useContext(EditCtx);
  const up = (f: string, v: string) => updateItem("lanches", idx, f, v);
  return (
    <FadeIn delay={delay}>
      <div className="menu-card p-5 flex flex-col gap-4 h-full">
        <CardActions onDuplicate={() => duplicateItem("lanches", idx)} onDelete={() => removeItem("lanches", idx)} />
        <div>
          <h3 className="font-barlow font-bold text-base leading-snug mb-2" style={{ color: C.yellow }}>
            <EditableText value={item.name} onChange={v => up("name", v)} />
          </h3>
          <p className="font-barlow text-sm leading-relaxed" style={{ color: "rgba(255,243,207,0.58)" }}>
            <EditableText value={item.description} onChange={v => up("description", v)} multiline />
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="font-barlow text-xs block mb-1" style={{ color: "rgba(255,243,207,0.35)" }}>Lanche</span>
              <EditableChip value={item.preco} onChange={v => up("preco", v)} chipClass="chip-yellow" />
            </div>
            <div className="text-right">
              <span className="font-barlow text-xs block mb-1" style={{ color: "rgba(255,243,207,0.35)" }}>Combo</span>
              <EditableChip value={item.combo} onChange={v => up("combo", v)} chipClass="chip-orange" />
            </div>
          </div>
          <span className="badge-combo">Combo: lanche + batata + refrigerante</span>
        </div>
      </div>
    </FadeIn>
  );
}

// ============================================================
// VEGAN CARD
// ============================================================
function VeganCard({ item, idx, delay = 0 }: { item: LancheItem; idx: number; delay?: number }) {
  const { updateItem, removeItem, duplicateItem } = useContext(EditCtx);
  const up = (f: string, v: string) => updateItem("veganos", idx, f, v);
  return (
    <FadeIn delay={delay}>
      <div className="vegan-card p-5 flex flex-col gap-4 h-full">
        <CardActions onDuplicate={() => duplicateItem("veganos", idx)} onDelete={() => removeItem("veganos", idx)} />
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-barlow font-bold text-base leading-snug" style={{ color: C.yellow }}>
              <EditableText value={item.name} onChange={v => up("name", v)} />
            </h3>
            <span className="badge-vegan flex-shrink-0"><Leaf size={10}/>Vegano</span>
          </div>
          <p className="font-barlow text-sm leading-relaxed" style={{ color: "rgba(255,243,207,0.58)" }}>
            <EditableText value={item.description} onChange={v => up("description", v)} multiline />
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="font-barlow text-xs block mb-1" style={{ color: "rgba(255,243,207,0.35)" }}>Lanche</span>
              <EditableChip value={item.preco} onChange={v => up("preco", v)} chipClass="chip-green" />
            </div>
            <div className="text-right">
              <span className="font-barlow text-xs block mb-1" style={{ color: "rgba(255,243,207,0.35)" }}>Combo</span>
              <EditableChip value={item.combo} onChange={v => up("combo", v)} chipClass="chip-green-lg" />
            </div>
          </div>
          <span className="badge-combo">Combo: lanche + batata + refrigerante</span>
        </div>
      </div>
    </FadeIn>
  );
}

// ============================================================
// SIMPLE CARD (adicionais, porções, bebidas, sobremesas)
// ============================================================
function SimpleCard({ item, idx, cat, chipColor = C.orange }: {
  item: SimpleItem; idx: number; cat: string; chipColor?: string;
}) {
  const { updateItem, removeItem, duplicateItem } = useContext(EditCtx);
  const up = (f: string, v: string) => updateItem(cat, idx, f, v);
  return (
    <div className="simple-card p-4 flex items-center justify-between gap-3">
      <CardActions onDuplicate={() => duplicateItem(cat, idx)} onDelete={() => removeItem(cat, idx)} />
      <div className="flex-1 min-w-0">
        <p className="font-barlow font-semibold text-sm" style={{ color: C.cream }}>
          <EditableText value={item.name} onChange={v => up("name", v)} />
        </p>
        {item.description !== undefined && (
          <p className="font-barlow text-xs mt-0.5" style={{ color: "rgba(255,243,207,0.4)" }}>
            <EditableText value={item.description} onChange={v => up("description", v)} />
          </p>
        )}
      </div>
      <span style={{ display: "inline-flex", alignItems: "center", background: `${chipColor}18`, border: `1px solid ${chipColor}45`, color: chipColor, borderRadius: "999px", padding: "3px 12px", fontFamily: "'Anton',sans-serif", fontSize: "1rem", flexShrink: 0 }}>
        <EditableText value={item.preco} onChange={v => up("preco", v)} />
      </span>
    </div>
  );
}

// ============================================================
// CERVEJA ROW
// ============================================================
function CervejaRow({ item, idx }: { item: CervejaItem; idx: number }) {
  const { updateItem, removeItem, duplicateItem } = useContext(EditCtx);
  const up = (f: string, v: string) => updateItem("cervejas", idx, f, v);
  return (
    <div className="beer-row grid grid-cols-3 px-5 py-4 items-center relative">
      <CardActions onDuplicate={() => duplicateItem("cervejas", idx)} onDelete={() => removeItem("cervejas", idx)} />
      <span className="font-barlow font-semibold text-sm" style={{ color: C.cream }}><EditableText value={item.name} onChange={v => up("name", v)} /></span>
      <span className="font-anton text-lg text-center" style={{ color: C.yellow }}><EditableText value={item.long} onChange={v => up("long", v)} /></span>
      <span className="font-anton text-lg text-right" style={{ color: C.orange }}><EditableText value={item.seiscentos} onChange={v => up("seiscentos", v)} /></span>
    </div>
  );
}

// ============================================================
// SECTIONS
// ============================================================
function LanchesSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="lanches" className="scroll-mt-16">
      <SectionHeader catKey="lanches" icon={<Utensils size={26} strokeWidth={1.5}/>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {siteData.lanches.map((item, i) => <LancheCard key={i} item={item} idx={i} delay={i * 45} />)}
      </div>
      <div className="mt-4"><AddItemBtn cat="lanches"/></div>
    </section>
  );
}

function VeganosSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="veganos" className="scroll-mt-16">
      <SectionHeader catKey="veganos" icon={<Leaf size={26} strokeWidth={1.5}/>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {siteData.veganos.map((item, i) => <VeganCard key={i} item={item} idx={i} delay={i * 55} />)}
      </div>
      <div className="mt-4"><AddItemBtn cat="veganos"/></div>
    </section>
  );
}

function AdicionaisSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="adicionais" className="scroll-mt-16">
      <SectionHeader catKey="adicionais" icon={<Tag size={24} strokeWidth={1.5}/>} />
      <FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl">
          {siteData.adicionais.map((item, i) => <SimpleCard key={i} item={item} idx={i} cat="adicionais" chipColor={C.orange} />)}
        </div>
        <div className="mt-3 max-w-2xl"><AddItemBtn cat="adicionais"/></div>
      </FadeIn>
    </section>
  );
}

function PorcoesSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="porcoes" className="scroll-mt-16">
      <SectionHeader catKey="porcoes" icon={<Flame size={24} strokeWidth={1.5}/>} />
      <FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
          {siteData.porcoes.map((item, i) => <SimpleCard key={i} item={item} idx={i} cat="porcoes" chipColor={C.yellow} />)}
        </div>
        <div className="mt-3 max-w-2xl"><AddItemBtn cat="porcoes"/></div>
      </FadeIn>
    </section>
  );
}

function SobremesaSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="sobremesa" className="scroll-mt-16">
      <SectionHeader catKey="sobremesas" icon={<Star size={24} strokeWidth={1.5}/>} />
      <FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
          {siteData.sobremesas.map((item, i) => <SimpleCard key={i} item={item} idx={i} cat="sobremesas" chipColor={C.orange} />)}
        </div>
        <div className="mt-3 max-w-md"><AddItemBtn cat="sobremesas"/></div>
      </FadeIn>
    </section>
  );
}

function BebidasSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="bebidas" className="scroll-mt-16">
      <SectionHeader catKey="bebidas" icon={<Droplets size={24} strokeWidth={1.5}/>} />
      <FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
          {siteData.bebidas.map((item, i) => <SimpleCard key={i} item={item} idx={i} cat="bebidas" chipColor={C.red} />)}
        </div>
        <div className="mt-3 max-w-lg"><AddItemBtn cat="bebidas"/></div>
      </FadeIn>
    </section>
  );
}

function CervejasSection() {
  const { siteData } = useContext(EditCtx);
  return (
    <section id="cervejas" className="scroll-mt-16">
      <SectionHeader catKey="cervejas" icon={<Beer size={24} strokeWidth={1.5}/>} />
      <FadeIn>
        <div className="overflow-hidden max-w-md rounded-2xl" style={{ border: "1px solid rgba(255,200,61,0.2)", background: "linear-gradient(145deg,#100C09,#0A0706)" }}>
          <div className="grid grid-cols-3 px-5 py-3 font-barlow text-xs font-bold uppercase tracking-widest" style={{ background: "rgba(255,200,61,0.06)", borderBottom: "1px solid rgba(255,200,61,0.12)", color: "rgba(255,243,207,0.4)" }}>
            <span>Cerveja</span><span className="text-center">Long</span><span className="text-right">600ml</span>
          </div>
          {siteData.cervejas.map((item, i) => <CervejaRow key={i} item={item} idx={i} />)}
        </div>
        <div className="mt-3 max-w-md"><AddItemBtn cat="cervejas"/></div>
      </FadeIn>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  const { siteData, updateHero, updateContact } = useContext(EditCtx);
  const { hero, contact } = siteData;
  return (
    <footer id="contato" className="relative z-10 mt-20 scroll-mt-16" style={{ background: "linear-gradient(to bottom,transparent,#080303 18%,#080303)" }}>
      <div style={{ height: "2px", background: "linear-gradient(to right,transparent,#FF2A1F,#FF9F1C,#FFC83D,#FF9F1C,#FF2A1F,transparent)" }}/>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-24">
          <div className="flex flex-col items-center md:items-start gap-5 flex-1">
            <ImageWithFallback src={logo} alt="Hamburgueria do Bixiga" className="w-24 h-24 object-contain"/>
            <h2 className="font-anton text-2xl md:text-3xl tracking-wide" style={{ color: C.red }}>
              <EditableText value={hero.footerCta} onChange={v => updateHero("footerCta", v)} />
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-anton text-lg tracking-wider" style={{ color: C.orange }}>CONTATO</h3>
            <div className="flex flex-col gap-3 font-barlow text-sm">
              <span className="flex items-center gap-3" style={{ color: C.orange }}><Instagram size={17}/><EditableText value={contact.instagram} onChange={v => updateContact("instagram", v)} /></span>
              <span className="flex items-center gap-3" style={{ color: "rgba(255,243,207,0.7)" }}><Phone size={17}/><EditableText value={contact.telefone} onChange={v => updateContact("telefone", v)} /></span>
              <span className="flex items-center gap-3" style={{ color: "rgba(255,243,207,0.7)" }}><MapPin size={17}/><EditableText value={contact.endereco} onChange={v => updateContact("endereco", v)} /></span>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-barlow text-xs" style={{ borderTop: "1px solid rgba(255,42,31,0.12)", color: "rgba(255,243,207,0.25)" }}>
          <span>© 2024 Hamburgueria do Bixiga. Todos os direitos reservados.</span>
          <span>Bixiga, São Paulo — SP</span>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// APP
// ============================================================
export default function App() {
  const [siteData,  setSiteData]  = useState<SiteData>(loadMenuData);
  const [editMode,  setEditMode]  = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [toastMsg,  setToastMsg]  = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 2400); };

  /** Atualiza siteData e salva automaticamente no localStorage. */
  const update = (updater: (prev: SiteData) => SiteData) => {
    setSiteData(prev => { const next = updater(prev); saveMenuData(next); return next; });
  };

  const updateHero     = (f: string, v: string) => update(p => ({ ...p, hero:    { ...p.hero,    [f]: v } }));
  const updateContact  = (f: string, v: string) => update(p => ({ ...p, contact: { ...p.contact, [f]: v } }));
  const updateCategory = (cat: string, f: string, v: string) => update(p => ({ ...p, categories: { ...p.categories, [cat]: { ...p.categories[cat], [f]: v } } }));
  const updateItem     = (cat: string, idx: number, f: string, v: string) => update(p => { const arr = [...(p as any)[cat]]; arr[idx] = { ...arr[idx], [f]: v }; return { ...p, [cat]: arr }; });

  const newItems: Record<string, any> = {
    lanches:    { name: "Novo lanche",       description: "Descrição do produto", preco: "R$ 0,00", combo: "R$ 0,00" },
    veganos:    { name: "Nova opção vegana", description: "Descrição do produto", preco: "R$ 0,00", combo: "R$ 0,00" },
    adicionais: { name: "Novo adicional",    description: "",                     preco: "R$ 0,00" },
    porcoes:    { name: "Nova porção",       description: "",                     preco: "R$ 0,00" },
    sobremesas: { name: "Nova sobremesa",    description: "",                     preco: "R$ 0,00" },
    bebidas:    { name: "Nova bebida",       description: "",                     preco: "R$ 0,00" },
    cervejas:   { name: "Nova cerveja",      long: "R$ 0,00", seiscentos: "R$ 0,00" },
  };
  const addItem       = (cat: string) => update(p => ({ ...p, [cat]: [...(p as any)[cat], { ...newItems[cat] }] }));
  const removeItem    = (cat: string, idx: number) => update(p => ({ ...p, [cat]: (p as any)[cat].filter((_: any, i: number) => i !== idx) }));
  const duplicateItem = (cat: string, idx: number) => update(p => { const arr = [...(p as any)[cat]]; arr.splice(idx + 1, 0, { ...arr[idx] }); return { ...p, [cat]: arr }; });

  const handleLogin = (u: string, pw: string) => {
    if (u === ADMIN_USER && pw === ADMIN_PASS) { setShowLogin(false); setEditMode(true); showToast("Modo edição ativado."); }
    else showToast("Usuário ou senha incorretos.");
  };
  const handleSave    = () => { saveMenuData(siteData); showToast("Alterações salvas com sucesso."); };
  const handleRestore = () => {
    if (confirm("Tem certeza que deseja restaurar o cardápio original? As alterações serão perdidas.")) {
      resetMenuData(); setSiteData(DEFAULT_DATA); setEditMode(false); showToast("Cardápio restaurado.");
    }
  };
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: "application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement("a"), { href: url, download: "cardapio-bixiga.json" });
    a.click(); URL.revokeObjectURL(url); showToast("JSON exportado.");
  };
  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try { const data = JSON.parse(ev.target?.result as string) as SiteData; setSiteData(data); saveMenuData(data); showToast("Cardápio importado com sucesso."); }
      catch { showToast("Erro ao importar. Verifique o arquivo JSON."); }
    };
    reader.readAsText(file); e.target.value = "";
  };

  const ctxVal: EditCtxType = { editMode, siteData, showToast, updateHero, updateContact, updateCategory, updateItem, addItem, removeItem, duplicateItem };
  const handlePrint = () => window.print();

  return (
    <EditCtx.Provider value={ctxVal}>
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Barlow',sans-serif", color: C.cream }}>
        <style>{globalStyles}</style>
        <NeonBg />

        {/* Hidden file input for JSON import */}
        <input type="file" ref={fileInputRef} accept=".json" style={{ display: "none" }} onChange={handleImportFile} />

        {editMode && (
          <AdminBar onSave={handleSave} onExit={() => setEditMode(false)} onRestore={handleRestore} onExport={handleExport} onImport={() => fileInputRef.current?.click()} onPrint={handlePrint} />
        )}

        <Nav onEditClick={() => setShowLogin(true)} editMode={editMode} />
        <Hero />

        <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pb-20 space-y-20">
          <LanchesSection />
          <div className="divider-section"/>
          <VeganosSection />
          <div className="divider-section"/>
          <AdicionaisSection />
          <div className="divider-section"/>
          <PorcoesSection />
          <div className="divider-section"/>
          <SobremesaSection />
          <div className="divider-section"/>
          <BebidasSection />
          <div className="divider-section"/>
          <CervejasSection />
        </main>

        <Footer />

        {showLogin && <LoginModal onLogin={handleLogin} onClose={() => setShowLogin(false)} />}

        {/* Toast */}
        {toastMsg && (
          <div className="toast-bar no-print">
            <CheckCircle size={14}/>{toastMsg}
          </div>
        )}
      </div>
    </EditCtx.Provider>
  );
}
