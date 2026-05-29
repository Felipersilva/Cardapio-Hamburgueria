/**
 * Hamburgueria do Bixiga — Cardápio Online (flyer atualizado)
 */

import { useState, useEffect, useRef, ReactNode, createContext, useContext } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logo from "@/imports/logo_bixiga_fundo_transparente.png";
import {
  type SiteData,
  type SectionColor,
  type MenuItem,
  type BebidaItem,
  type ItemCategory,
  loadMenuData,
  saveMenuData,
  resetMenuData,
  syncMenuJsonFile,
  downloadMenuJson,
} from "@/lib/menuData";
import {
  Instagram, Phone, MapPin, Menu, X, Download,
  Utensils, Flame, ChefHat, Wine, Droplets,
  Pencil, Trash2, Copy, Save, LogOut, RotateCcw, Upload, Plus, Lock, CheckCircle, MessageCircle,
} from "lucide-react";

const ADMIN_USER = "admin";
const ADMIN_PASS = "bixiga123";

const PAYMENT_LOGOS = [
  { file: "mastercard.svg", label: "Mastercard" },
  { file: "visa.svg", label: "Visa" },
  { file: "elo.svg", label: "Elo" },
  { file: "pix.svg", label: "Pix" },
] as const;

const DELIVERY_LOGOS = [
  { file: "ifood.svg", label: "iFood" },
  { file: "keeta.svg", label: "Keeta" },
  { file: "99food.svg", label: "99 Food" },
  { file: "Rappi.svg", label: "Rappi" },
] as const;

interface EditCtxType {
  editMode: boolean;
  siteData: SiteData;
  showToast: (msg: string) => void;
  updateInstitutional: (field: string, val: string) => void;
  updateHero: (field: string, val: string) => void;
  updateContact: (field: string, val: string) => void;
  updateCategory: (cat: string, field: string, val: string) => void;
  updateItem: (cat: string, idx: number, field: string, val: string) => void;
  addItem: (cat: string) => void;
  removeItem: (cat: string, idx: number) => void;
  duplicateItem: (cat: string, idx: number) => void;
}

const EMPTY_DATA: SiteData = {
  institutional: { pagamento: "", horarioTitulo: "", horario: "", comboTitulo: "", comboDetalhe: "", welcome: "" },
  hero: { btnPrimary: "", footerCta: "" },
  contact: { instagram: "", telefone: "", endereco: "", whatsapp: "" },
  categories: {},
  lanches: [], porcoes: [], executivos: [], alacarte: [], bebidas: [],
};

const EditCtx = createContext<EditCtxType>({
  editMode: false, siteData: EMPTY_DATA,
  showToast: () => {}, updateInstitutional: () => {}, updateHero: () => {}, updateContact: () => {},
  updateCategory: () => {}, updateItem: () => {}, addItem: () => {},
  removeItem: () => {}, duplicateItem: () => {},
});

const C: Record<SectionColor | "bg" | "card" | "cream", string> = {
  red: "#FF2A1F", orange: "#FF9F1C", yellow: "#FFC83D", green: "#39FF14",
  cream: "#FFF3CF", bg: "#050505", card: "#0D0B09",
};
const COLOR_MAP: Record<SectionColor, string> = { red: C.red, orange: C.orange, yellow: C.yellow, green: C.green };

const navLinks = [
  { label: "Lanches", href: "#lanches" },
  { label: "Porções", href: "#porcoes" },
  { label: "Pratos Executivos", href: "#executivos" },
  { label: "À La Carte", href: "#alacarte" },
  { label: "Bebidas", href: "#bebidas" },
  { label: "Contato", href: "#contato" },
];

const globalStyles = `
  html { scroll-behavior: smooth; }
  .font-anton  { font-family: 'Anton', sans-serif; }
  .font-barlow { font-family: 'Barlow', sans-serif; }

  .menu-card {
    background: linear-gradient(145deg, #100C09, #0A0706);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    position: relative;
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
  }
  .menu-card:hover { transform: translateY(-4px); border-color: rgba(255,159,28,0.35); box-shadow: 0 8px 32px rgba(0,0,0,0.5); }

  .simple-card {
    background: linear-gradient(145deg, #100C09, #0A0706);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px;
    position: relative;
    transition: transform 0.22s ease, border-color 0.22s ease;
  }
  .simple-card:hover { transform: translateY(-2px); border-color: rgba(255,159,28,0.3); }

  .chip-yellow  { display:inline-flex;align-items:center;background:rgba(255,200,61,0.1);border:1px solid rgba(255,200,61,0.35);color:#FFC83D;border-radius:999px;padding:3px 12px;font-family:'Anton',sans-serif;font-size:1.1rem;letter-spacing:0.03em; }
  .chip-orange  { display:inline-flex;align-items:center;background:rgba(255,159,28,0.12);border:1px solid rgba(255,159,28,0.4);color:#FF9F1C;border-radius:999px;padding:3px 12px;font-family:'Anton',sans-serif;font-size:1.15rem;letter-spacing:0.03em; }

  .btn-primary  { display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#FF2A1F;border:2px solid #FF2A1F;color:#fff;font-family:'Anton',sans-serif;letter-spacing:0.08em;padding:13px 30px;font-size:1rem;border-radius:8px;box-shadow:0 4px 20px rgba(255,42,31,0.35);transition:all 0.25s ease;cursor:pointer;text-decoration:none; }
  .btn-primary:hover { background:#e8241a;box-shadow:0 6px 28px rgba(255,42,31,0.5);transform:translateY(-1px);color:#fff; }

  .nav-anchor { color:rgba(255,243,207,0.5);font-family:'Barlow',sans-serif;font-weight:600;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;text-decoration:none;padding:4px 2px;border-bottom:1px solid transparent;transition:color 0.2s,border-color 0.2s;white-space:nowrap; }
  .nav-anchor:hover { color:#FF9F1C;border-bottom-color:rgba(255,159,28,0.45); }

  body.menu-open { overflow: hidden; touch-action: none; }

  .mobile-menu-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    width: 100%;
    height: 100dvh;
    min-height: 100dvh;
    background:
      radial-gradient(circle at 50% -8%, rgba(255, 70, 30, 0.16), transparent 42%),
      radial-gradient(circle at 80% 100%, rgba(255, 42, 31, 0.08), transparent 50%),
      #050505;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    padding: calc(env(safe-area-inset-top, 0px) + 28px) 28px calc(env(safe-area-inset-bottom, 0px) + 32px);
    display: flex;
    flex-direction: column;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(14px) scale(0.98);
    transition:
      opacity 300ms ease,
      transform 300ms ease,
      visibility 0ms linear 300ms;
  }
  .mobile-menu-overlay.mobile-menu-open {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0) scale(1);
    transition:
      opacity 300ms ease,
      transform 300ms ease,
      visibility 0ms linear 0ms;
  }
  .mobile-menu-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    margin-bottom: 8px;
    padding-bottom: 16px;
    border-bottom: 1px solid rgba(255, 159, 28, 0.22);
    box-shadow: 0 1px 0 rgba(255, 42, 31, 0.12);
  }
  .mobile-menu-brand {
    font-family: 'Anton', sans-serif;
    font-size: 1.35rem;
    letter-spacing: 0.14em;
    color: #FF9F1C;
    text-transform: uppercase;
  }
  .mobile-menu-close {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 48px;
    min-height: 48px;
    width: 48px;
    height: 48px;
    border-radius: 12px;
    border: 1px solid rgba(255, 243, 207, 0.15);
    background: rgba(255, 255, 255, 0.04);
    color: #FFF3CF;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
  }
  .mobile-menu-close:hover,
  .mobile-menu-close:active {
    background: rgba(255, 159, 28, 0.12);
    border-color: rgba(255, 159, 28, 0.45);
    color: #FF9F1C;
  }
  .mobile-menu-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 12px 0 24px;
    min-height: 0;
  }
  .mobile-menu-links {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 320px;
    gap: 28px;
  }
  .mobile-nav-link {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 10px 16px;
    width: 100%;
    font-family: 'Barlow', sans-serif;
    font-weight: 700;
    font-size: clamp(1.25rem, 5.5vw, 1.75rem);
    line-height: 1.35;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    text-decoration: none;
    text-align: center;
    color: rgba(255, 243, 207, 0.72);
    border-bottom: 1px solid transparent;
    transition: color 0.2s ease, border-color 0.2s ease, text-shadow 0.2s ease;
  }
  .mobile-nav-link:hover,
  .mobile-nav-link:active,
  .mobile-nav-link:focus-visible {
    color: #FFC83D;
    border-bottom-color: rgba(255, 159, 28, 0.35);
    text-shadow: 0 0 20px rgba(255, 159, 28, 0.25);
  }
  .mobile-menu-divider {
    width: min(100%, 280px);
    height: 1px;
    margin: 20px auto;
    background: linear-gradient(to right, transparent, rgba(255, 42, 31, 0.55), rgba(255, 159, 28, 0.55), transparent);
    box-shadow: 0 0 12px rgba(255, 159, 28, 0.2);
  }
  .mobile-menu-edit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 48px;
    padding: 12px 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 159, 28, 0.35);
    background: rgba(255, 159, 28, 0.08);
    font-family: 'Barlow', sans-serif;
    font-weight: 600;
    font-size: 0.8rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(255, 159, 28, 0.9);
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
  }
  .mobile-menu-edit:hover,
  .mobile-menu-edit:active {
    background: rgba(255, 159, 28, 0.16);
    border-color: rgba(255, 159, 28, 0.55);
    color: #FF9F1C;
  }
  .mobile-menu-footer {
    flex-shrink: 0;
    margin-top: auto;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 42, 31, 0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
  }
  .mobile-menu-footer a,
  .mobile-menu-footer span {
    font-family: 'Barlow', sans-serif;
    font-size: 0.82rem;
    letter-spacing: 0.06em;
    color: rgba(255, 243, 207, 0.5);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s;
  }
  .mobile-menu-footer a:hover { color: #FF9F1C; }

  .divider-section { height:1px;background:linear-gradient(to right,transparent,rgba(255,42,31,0.3),rgba(255,159,28,0.3),transparent); }

  .combo-banner {
    background: linear-gradient(90deg, rgba(255,200,61,0.18), rgba(255,159,28,0.12));
    border: 1px solid rgba(255,200,61,0.45);
    border-radius: 12px;
    padding: 16px 20px;
    text-align: center;
    margin-bottom: 24px;
    box-shadow: 0 0 24px rgba(255,200,61,0.08);
  }

  .inst-block {
    background: linear-gradient(145deg, rgba(16,12,9,0.95), rgba(10,7,6,0.98));
    border: 1px solid rgba(255,42,31,0.2);
    border-radius: 14px;
    padding: 16px 18px;
  }

  .logo-img { height: 36px; width: auto; max-width: 72px; object-fit: contain; display: block; }
  .logo-placeholder {
    height: 36px; min-width: 64px; padding: 0 10px;
    display: flex; align-items: center; justify-content: center;
    border-radius: 6px; border: 1px dashed rgba(255,159,28,0.35);
    font-family: 'Barlow', sans-serif; font-size: 0.65rem; font-weight: 700;
    letter-spacing: 0.06em; text-transform: uppercase; color: rgba(255,243,207,0.55);
  }

  .bebida-pill {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 10px 18px; border-radius: 999px;
    background: rgba(255,42,31,0.08); border: 1px solid rgba(255,42,31,0.28);
    font-family: 'Barlow', sans-serif; font-weight: 600; font-size: 0.82rem;
    letter-spacing: 0.08em; text-transform: uppercase; color: #FFF3CF;
  }

  .whatsapp-link {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 12px 20px; border-radius: 999px;
    background: rgba(37,211,102,0.12); border: 1px solid rgba(37,211,102,0.4);
    color: #25D366; text-decoration: none; font-family: 'Barlow', sans-serif;
    font-weight: 700; font-size: 1rem; transition: all 0.2s;
  }
  .whatsapp-link:hover { background: rgba(37,211,102,0.2); transform: translateY(-1px); }

  @keyframes float-logo { 0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)} }
  .float-logo { animation:float-logo 6s ease-in-out infinite; }
  @keyframes pulse-ring { 0%,100%{opacity:.4;transform:scale(1)}50%{opacity:.65;transform:scale(1.04)} }
  .pulse-ring { animation:pulse-ring 4s ease-in-out infinite; }

  ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:rgba(255,42,31,0.25);border-radius:2px}

  .admin-bar { position:sticky;top:0;z-index:60;background:rgba(8,4,2,0.98);border-bottom:1px solid rgba(255,159,28,0.28);backdrop-filter:blur(12px);padding:8px 0; }
  .admin-btn  { display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:rgba(255,243,207,0.65);font-family:'Barlow',sans-serif;font-size:0.72rem;font-weight:600;letter-spacing:0.06em;padding:6px 10px;border-radius:6px;cursor:pointer;transition:all 0.15s;white-space:nowrap; }
  .admin-btn:hover  { background:rgba(255,255,255,0.1);color:#FFF3CF; }
  .admin-btn.green  { border-color:rgba(57,255,20,0.3);color:rgba(57,255,20,0.8); }
  .admin-btn.warn   { border-color:rgba(255,42,31,0.3);color:rgba(255,42,31,0.8); }

  .editable-hover { cursor:pointer;border-radius:3px;outline:1px dashed transparent;transition:outline-color 0.15s,background 0.15s; }
  .editable-hover:hover { outline-color:rgba(255,159,28,0.45);background:rgba(255,159,28,0.07); }
  .edit-pencil { display:inline-flex;vertical-align:middle;margin-left:3px;opacity:0;color:rgba(255,159,28,0.7);transition:opacity 0.15s; }
  .editable-hover:hover .edit-pencil { opacity:1; }
  .editable-input { background:rgba(255,159,28,0.08);border:1px solid rgba(255,159,28,0.5);border-radius:4px;color:inherit;font:inherit;padding:2px 8px;outline:none;width:100%;display:block; }
  textarea.editable-input { resize:vertical;min-height:66px; }
  .auth-input { background:rgba(255,255,255,0.05);border:1px solid rgba(255,159,28,0.25);border-radius:8px;color:#FFF3CF;font-family:'Barlow',sans-serif;font-size:0.9rem;padding:10px 14px;outline:none;width:100%; }
  .card-actions { position:absolute;top:8px;right:8px;display:flex;gap:4px;opacity:0;transition:opacity 0.2s;z-index:5; }
  .menu-card:hover .card-actions, .simple-card:hover .card-actions { opacity:1; }
  .card-action-btn { padding:5px;border-radius:5px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.1);color:rgba(255,243,207,0.6);cursor:pointer;display:flex; }
  .card-action-btn:hover { background:rgba(255,159,28,0.15);border-color:rgba(255,159,28,0.4);color:#FF9F1C; }
  .add-item-btn { display:flex;align-items:center;justify-content:center;gap:6px;background:rgba(255,159,28,0.07);border:1px dashed rgba(255,159,28,0.3);color:rgba(255,159,28,0.65);font-family:'Barlow',sans-serif;font-size:0.8rem;font-weight:600;padding:10px 16px;border-radius:10px;cursor:pointer;width:100%; }
  .color-dot { width:13px;height:13px;border-radius:50%;cursor:pointer;border:1.5px solid transparent; }
  .color-dot.active { border-color:#fff; }
  .modal-overlay { position:fixed;inset:0;z-index:200;background:rgba(0,0,0,0.82);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center; }
  .toast-bar { position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:300;background:rgba(10,8,5,0.96);border:1px solid rgba(57,255,20,0.4);color:#39FF14;font-family:'Barlow',sans-serif;font-size:0.82rem;font-weight:600;padding:8px 18px;border-radius:999px;display:flex;align-items:center;gap:6px;white-space:nowrap; }

  @media print {
    .no-print,.admin-bar,.card-actions,.add-item-btn,.edit-pencil,.modal-overlay { display:none !important; }
    #hero-section { break-inside:avoid; }
    .neon-bg { display:none !important; }
  }
`;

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

function NeonBg() {
  return (
    <div className="neon-bg fixed inset-0 overflow-hidden pointer-events-none z-0">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#fff" strokeWidth="0.3"/>
          </pattern>
          <radialGradient id="gHero" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FF2A1F" stopOpacity="0.1"/><stop offset="100%" stopColor="#FF2A1F" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" opacity="0.04"/>
        <ellipse cx="50%" cy="20%" rx="260" ry="220" fill="url(#gHero)"/>
      </svg>
    </div>
  );
}

function EditableText({ value, onChange, multiline = false, className = "" }: {
  value: string; onChange: (v: string) => void; multiline?: boolean; className?: string;
}) {
  const { editMode, showToast } = useContext(EditCtx);
  const [editing, setEditing] = useState(false);
  const commit = (v: string) => { onChange(v.trim() || value); setEditing(false); showToast("Alteração salva"); };
  if (!editMode) return <span className={className}>{value}</span>;
  if (editing) {
    if (multiline) return <textarea className="editable-input" defaultValue={value} autoFocus rows={4} onBlur={e => commit(e.target.value)} />;
    return <input className="editable-input" defaultValue={value} autoFocus onBlur={e => commit(e.target.value)} onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} />;
  }
  return <span className={`editable-hover ${className}`} onClick={() => setEditing(true)}>{value}<span className="edit-pencil"><Pencil size={9}/></span></span>;
}

function EditableChip({ value, onChange, chipClass }: { value: string; onChange: (v: string) => void; chipClass: string }) {
  const { editMode, showToast } = useContext(EditCtx);
  const [editing, setEditing] = useState(false);
  if (!editMode) return <span className={chipClass}>{value}</span>;
  if (editing) {
    return <input className={chipClass} style={{ border: "1px solid currentColor", background: "rgba(0,0,0,0.3)", outline: "none", minWidth: 88, borderRadius: 999 }} defaultValue={value} autoFocus size={8}
      onBlur={e => { onChange(e.target.value); setEditing(false); showToast("Alteração salva"); }}
      onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
    />;
  }
  return <span className={`${chipClass} editable-hover`} style={{ cursor: "pointer" }} onClick={() => setEditing(true)}>{value}<span className="edit-pencil"><Pencil size={9}/></span></span>;
}

function CardActions({ onDuplicate, onDelete }: { onDuplicate: () => void; onDelete: () => void }) {
  const { editMode } = useContext(EditCtx);
  if (!editMode) return null;
  return (
    <div className="card-actions no-print">
      <button type="button" onClick={onDuplicate} className="card-action-btn" title="Duplicar"><Copy size={12}/></button>
      <button type="button" onClick={() => { if (confirm("Remover este item?")) onDelete(); }} className="card-action-btn" title="Remover"><Trash2 size={12}/></button>
    </div>
  );
}

function AddItemBtn({ cat }: { cat: string }) {
  const { editMode, addItem } = useContext(EditCtx);
  if (!editMode) return null;
  return <button type="button" onClick={() => addItem(cat)} className="add-item-btn no-print"><Plus size={14}/>Adicionar item</button>;
}

function CategoryColorPicker({ cat, current }: { cat: string; current: SectionColor }) {
  const { editMode, updateCategory } = useContext(EditCtx);
  if (!editMode) return null;
  return (
    <div className="flex items-center gap-1 ml-2 no-print">
      {(["red", "orange", "yellow", "green"] as SectionColor[]).map(c => (
        <button key={c} type="button" className={`color-dot ${current === c ? "active" : ""}`} style={{ background: COLOR_MAP[c] }} onClick={() => updateCategory(cat, "color", c)} title={c} />
      ))}
    </div>
  );
}

function LogoImage({ file, label }: { file: string; label: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="logo-placeholder">{label}</div>;
  return <img src={`/assets/logos/${file}`} alt={label} className="logo-img" onError={() => setFailed(true)} />;
}

function MultilineBlock({ text, onChange, className = "" }: { text: string; onChange: (v: string) => void; className?: string }) {
  const lines = text.split("\n");
  return (
    <div className={className}>
      {lines.map((line, i) => (
        <p key={i} className="font-barlow font-bold text-xs md:text-sm tracking-widest uppercase leading-snug" style={{ color: C.cream }}>
          <EditableText value={line} onChange={v => {
            const next = [...lines]; next[i] = v;
            onChange(next.join("\n"));
          }} />
        </p>
      ))}
    </div>
  );
}

function AdminBar({ onSave, onExit, onRestore, onExport, onImport, onPrint }: {
  onSave: () => void; onExit: () => void; onRestore: () => void;
  onExport: () => void; onImport: () => void; onPrint: () => void;
}) {
  return (
    <div className="admin-bar no-print">
      <div className="max-w-7xl mx-auto px-3 md:px-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2"><Pencil size={14} style={{ color: "#FF9F1C" }}/><span className="font-barlow text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(255,159,28,0.85)" }}>Modo Edição</span></div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button type="button" onClick={onSave} className="admin-btn green"><Save size={13}/><span className="hidden sm:inline">Salvar</span></button>
          <button type="button" onClick={onPrint} className="admin-btn"><Download size={13}/><span className="hidden sm:inline">PDF</span></button>
          <button type="button" onClick={onExport} className="admin-btn"><Upload size={13}/><span className="hidden sm:inline">Exportar</span></button>
          <button type="button" onClick={onImport} className="admin-btn"><Upload size={13} style={{ transform: "rotate(180deg)" }}/><span className="hidden sm:inline">Importar</span></button>
          <button type="button" onClick={onRestore} className="admin-btn warn"><RotateCcw size={13}/><span className="hidden sm:inline">Restaurar</span></button>
          <button type="button" onClick={onExit} className="admin-btn"><LogOut size={13}/><span className="hidden sm:inline">Sair</span></button>
        </div>
      </div>
    </div>
  );
}

function LoginModal({ onLogin, onClose }: { onLogin: (u: string, p: string) => void; onClose: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);
  return (
    <div className="modal-overlay no-print" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0A0706", border: "1px solid rgba(255,159,28,0.3)", borderRadius: 16, padding: "32px 28px", width: "100%", maxWidth: 360, margin: "0 16px" }}>
        <h2 className="font-anton text-xl mb-4" style={{ color: "#FF9F1C" }}>Entrar como Admin</h2>
        <form onSubmit={e => { e.preventDefault(); if (user === ADMIN_USER && pass === ADMIN_PASS) onLogin(user, pass); else { setErr(true); setTimeout(() => setErr(false), 2200); } }} className="flex flex-col gap-3">
          <input type="text" placeholder="Usuário" value={user} onChange={e => setUser(e.target.value)} className="auth-input" />
          <input type="password" placeholder="Senha" value={pass} onChange={e => setPass(e.target.value)} className="auth-input" />
          {err && <p className="font-barlow text-xs text-center" style={{ color: "#FF2A1F" }}>Usuário ou senha incorretos.</p>}
          <button type="submit" className="btn-primary"><Lock size={14}/>Entrar</button>
        </form>
      </div>
    </div>
  );
}

function Nav({ onEditClick, editMode }: { onEditClick: () => void; editMode: boolean }) {
  const { siteData } = useContext(EditCtx);
  const { contact } = siteData;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const openMenu = () => setIsMenuOpen(true);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const handleNavClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 320);
  };

  const waDigits = contact.whatsapp.replace(/\D/g, "");

  return (
    <>
      <nav
        className="no-print sticky top-0 z-50"
        style={{ background: "rgba(5,5,5,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,42,31,0.18)" }}
        aria-hidden={isMenuOpen}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="hidden lg:flex items-center justify-between py-3 gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              {navLinks.map(l => (
                <a key={l.href} href={l.href} className="nav-anchor">{l.label}</a>
              ))}
            </div>
            {!editMode && (
              <button
                type="button"
                onClick={onEditClick}
                className="font-barlow font-semibold text-xs tracking-widest uppercase flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ border: "1px solid rgba(255,159,28,0.35)", color: "rgba(255,159,28,0.85)" }}
              >
                <Pencil size={12}/>Editar cardápio
              </button>
            )}
          </div>

          <div className="lg:hidden flex items-center justify-between py-3">
            <span className="font-anton text-xs tracking-widest" style={{ color: C.orange }}>BIXIGA</span>
            <button
              type="button"
              onClick={() => (isMenuOpen ? closeMenu() : openMenu())}
              className="flex items-center justify-center"
              style={{ color: C.cream, minWidth: 44, minHeight: 44 }}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={26} strokeWidth={2}/> : <Menu size={26} strokeWidth={2}/>}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-menu-overlay lg:hidden ${isMenuOpen ? "mobile-menu-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!isMenuOpen}
      >
        <header className="mobile-menu-header">
          <span className="mobile-menu-brand">BIXIGA</span>
          <button type="button" className="mobile-menu-close" onClick={closeMenu} aria-label="Fechar menu">
            <X size={28} strokeWidth={2}/>
          </button>
        </header>

        <div className="mobile-menu-body">
          <nav className="mobile-menu-links" aria-label="Seções do cardápio">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="mobile-nav-link"
                onClick={handleNavClick(l.href)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {!editMode && (
            <>
              <div className="mobile-menu-divider" aria-hidden="true"/>
              <button
                type="button"
                className="mobile-menu-edit"
                onClick={() => { closeMenu(); onEditClick(); }}
              >
                <Pencil size={16}/>
                Editar cardápio
              </button>
            </>
          )}
        </div>

        <footer className="mobile-menu-footer">
          <a href={`https://wa.me/55${waDigits}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={15}/>
            WhatsApp: {contact.whatsapp}
          </a>
          <a href={`https://instagram.com/${contact.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer">
            <Instagram size={15}/>
            Instagram: {contact.instagram}
          </a>
          <span>
            <MapPin size={15}/>
            {contact.endereco}
          </span>
        </footer>
      </div>
    </>
  );
}

function Hero() {
  const { siteData, editMode, updateInstitutional, updateHero, updateContact } = useContext(EditCtx);
  const { institutional: inst, hero, contact } = siteData;
  const waDigits = contact.whatsapp.replace(/\D/g, "");

  return (
    <section id="hero-section" className="relative z-10 px-4 pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="inst-block text-center md:text-left">
            <MultilineBlock text={inst.pagamento} onChange={v => updateInstitutional("pagamento", v)} />
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
              {PAYMENT_LOGOS.map(l => <LogoImage key={l.file} file={l.file} label={l.label} />)}
            </div>
          </div>

          <div className="inst-block text-center flex flex-col items-center justify-center order-first md:order-none">
            <div className="relative float-logo mb-2">
              <ImageWithFallback src={logo} alt="Hamburgueria do Bixiga" className="w-40 h-40 md:w-52 md:h-52 object-contain mx-auto"/>
            </div>
            {editMode ? (
              <div className="btn-primary mt-2" style={{ cursor: "default" }}><EditableText value={hero.btnPrimary} onChange={v => updateHero("btnPrimary", v)} /></div>
            ) : (
              <a href="#lanches" className="btn-primary mt-2">{hero.btnPrimary}</a>
            )}
          </div>

          <div className="inst-block text-center md:text-right">
            <p className="font-barlow font-bold text-xs tracking-widest uppercase mb-2" style={{ color: C.orange }}>
              <EditableText value={inst.horarioTitulo} onChange={v => updateInstitutional("horarioTitulo", v)} />
            </p>
            <MultilineBlock text={inst.horario} onChange={v => updateInstitutional("horario", v)} className="md:items-end" />
            <p className="font-barlow text-xs tracking-widest uppercase mt-4 mb-2" style={{ color: "rgba(255,243,207,0.5)" }}>Delivery</p>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
              {DELIVERY_LOGOS.map(l => <LogoImage key={l.file} file={l.file} label={l.label} />)}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <a href={`https://wa.me/55${waDigits}`} target="_blank" rel="noopener noreferrer" className="whatsapp-link no-print">
            <MessageCircle size={22}/>
            <EditableText value={contact.whatsapp} onChange={v => updateContact("whatsapp", v)} />
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ catKey, icon }: { catKey: string; icon: ReactNode }) {
  const { siteData, updateCategory } = useContext(EditCtx);
  const cat = siteData.categories[catKey];
  if (!cat) return null;
  const clr = COLOR_MAP[cat.color];
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2 flex-wrap">
        <span style={{ color: clr }}>{icon}</span>
        <h2 className="font-anton text-2xl md:text-4xl tracking-wide" style={{ color: clr }}>
          <EditableText value={cat.title} onChange={v => updateCategory(catKey, "title", v)} />
        </h2>
        <CategoryColorPicker cat={catKey} current={cat.color} />
      </div>
      {cat.subtitle ? (
        <p className="font-barlow text-sm ml-0 md:ml-9" style={{ color: "rgba(255,243,207,0.45)" }}>
          <EditableText value={cat.subtitle} onChange={v => updateCategory(catKey, "subtitle", v)} />
        </p>
      ) : null}
      <div className="divider-section mt-4"/>
    </div>
  );
}

function ComboBanner() {
  const { siteData, updateInstitutional } = useContext(EditCtx);
  const { institutional: inst } = siteData;
  return (
    <div className="combo-banner">
      <p className="font-anton text-base md:text-lg tracking-wide" style={{ color: C.yellow }}>
        <EditableText value={inst.comboTitulo} onChange={v => updateInstitutional("comboTitulo", v)} />
      </p>
      <p className="font-barlow font-semibold text-sm md:text-base mt-2" style={{ color: C.orange }}>
        <EditableText value={inst.comboDetalhe} onChange={v => updateInstitutional("comboDetalhe", v)} />
      </p>
    </div>
  );
}

function MenuItemCard({ item, idx, cat, delay = 0, chipClass = "chip-yellow" }: {
  item: MenuItem; idx: number; cat: ItemCategory; delay?: number; chipClass?: string;
}) {
  const { updateItem, removeItem, duplicateItem } = useContext(EditCtx);
  const up = (f: string, v: string) => updateItem(cat, idx, f, v);
  return (
    <FadeIn delay={delay}>
      <div className="menu-card p-5 flex flex-col gap-4 h-full">
        <CardActions onDuplicate={() => duplicateItem(cat, idx)} onDelete={() => removeItem(cat, idx)} />
        <div>
          <h3 className="font-barlow font-bold text-base leading-snug mb-2" style={{ color: C.yellow }}>
            <EditableText value={item.name} onChange={v => up("name", v)} />
          </h3>
          {item.description !== "" && (
            <p className="font-barlow text-sm leading-relaxed" style={{ color: "rgba(255,243,207,0.58)" }}>
              <EditableText value={item.description} onChange={v => up("description", v)} multiline />
            </p>
          )}
        </div>
        <div className="mt-auto"><EditableChip value={item.preco} onChange={v => up("preco", v)} chipClass={chipClass} /></div>
      </div>
    </FadeIn>
  );
}

function ItemGridSection({ id, catKey, icon, chipClass = "chip-yellow", cols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" }: {
  id: string; catKey: ItemCategory; icon: ReactNode; chipClass?: string; cols?: string;
}) {
  const { siteData } = useContext(EditCtx);
  const items = siteData[catKey] as MenuItem[];
  return (
    <section id={id} className="scroll-mt-20">
      <SectionHeader catKey={catKey} icon={icon} />
      {catKey === "lanches" && <ComboBanner />}
      <div className={`grid ${cols} gap-4`}>
        {items.map((item, i) => <MenuItemCard key={i} item={item} idx={i} cat={catKey} delay={i * 40} chipClass={chipClass} />)}
      </div>
      <div className="mt-4"><AddItemBtn cat={catKey} /></div>
    </section>
  );
}

function BebidasSection() {
  const { siteData, updateItem, removeItem, duplicateItem, addItem, editMode } = useContext(EditCtx);
  const items = siteData.bebidas;
  return (
    <section id="bebidas" className="scroll-mt-20">
      <SectionHeader catKey="bebidas" icon={<Droplets size={24} strokeWidth={1.5}/>} />
      <FadeIn>
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {items.map((item: BebidaItem, i) => (
            <div key={i} className="bebida-pill relative">
              {editMode && (
                <div className="card-actions no-print" style={{ position: "static", opacity: 1, marginBottom: 4, justifyContent: "flex-end" }}>
                  <button type="button" onClick={() => duplicateItem("bebidas", i)} className="card-action-btn"><Copy size={10}/></button>
                  <button type="button" onClick={() => { if (confirm("Remover?")) removeItem("bebidas", i); }} className="card-action-btn"><Trash2 size={10}/></button>
                </div>
              )}
              <EditableText value={item.name} onChange={v => updateItem("bebidas", i, "name", v)} />
            </div>
          ))}
        </div>
        {editMode && <div className="mt-4 max-w-xs"><button type="button" onClick={() => addItem("bebidas")} className="add-item-btn"><Plus size={14}/>Adicionar bebida</button></div>}
      </FadeIn>
    </section>
  );
}

function WelcomeBanner() {
  const { siteData, updateInstitutional } = useContext(EditCtx);
  return (
    <p className="font-anton text-2xl md:text-3xl text-center tracking-wide py-12" style={{ color: C.orange }}>
      <EditableText value={siteData.institutional.welcome} onChange={v => updateInstitutional("welcome", v)} />
    </p>
  );
}

function Footer() {
  const { siteData, updateHero, updateContact } = useContext(EditCtx);
  const { hero, contact } = siteData;
  return (
    <footer id="contato" className="relative z-10 mt-8 scroll-mt-20" style={{ background: "linear-gradient(to bottom,transparent,#080303 18%,#080303)" }}>
      <div style={{ height: "2px", background: "linear-gradient(to right,transparent,#FF2A1F,#FF9F1C,#FFC83D,transparent)" }}/>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-24">
          <div className="flex flex-col items-center md:items-start gap-5 flex-1">
            <ImageWithFallback src={logo} alt="Hamburgueria do Bixiga" className="w-24 h-24 object-contain"/>
            <h2 className="font-anton text-2xl md:text-3xl tracking-wide text-center md:text-left" style={{ color: C.red }}>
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
          <span>© {new Date().getFullYear()} Hamburgueria do Bixiga. Todos os direitos reservados.</span>
          <span>Bixiga, São Paulo — SP</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 2400); };

  useEffect(() => {
    loadMenuData().then(setSiteData).catch(() => showToast("Erro ao carregar cardápio.")).finally(() => setLoading(false));
  }, []);

  const update = (updater: (prev: SiteData) => SiteData) => {
    // Capture editMode when the edit is initiated — not inside the setState updater.
    // If we read editMode (or a ref updated on render) inside the updater, exiting edit
    // mode before React flushes the queue would skip JSON sync for in-flight edits.
    const shouldSyncJson = editMode;
    setSiteData(prev => {
      if (!prev) return prev;
      const next = updater(prev);
      saveMenuData(next, { syncJson: shouldSyncJson });
      return next;
    });
  };

  const updateInstitutional = (f: string, v: string) => update(p => ({ ...p, institutional: { ...p.institutional, [f]: v } }));
  const updateHero = (f: string, v: string) => update(p => ({ ...p, hero: { ...p.hero, [f]: v } }));
  const updateContact = (f: string, v: string) => update(p => ({ ...p, contact: { ...p.contact, [f]: v } }));
  const updateCategory = (cat: string, f: string, v: string) => update(p => ({ ...p, categories: { ...p.categories, [cat]: { ...p.categories[cat], [f]: v } } }));
  const updateItem = (cat: string, idx: number, f: string, v: string) => update(p => {
    const arr = [...(p as Record<string, unknown[]>)[cat]];
    arr[idx] = { ...(arr[idx] as object), [f]: v };
    return { ...p, [cat]: arr };
  });

  const menuTemplate: MenuItem = { name: "NOVO ITEM", description: "", preco: "R$ 0,00" };
  const newItems: Record<string, MenuItem | BebidaItem> = {
    lanches: menuTemplate, porcoes: menuTemplate, executivos: menuTemplate, alacarte: menuTemplate,
    bebidas: { name: "NOVA BEBIDA" },
  };
  const addItem = (cat: string) => update(p => ({ ...p, [cat]: [...(p as Record<string, unknown[]>)[cat], { ...newItems[cat] }] }));
  const removeItem = (cat: string, idx: number) => update(p => ({ ...p, [cat]: (p as Record<string, unknown[]>)[cat].filter((_, i) => i !== idx) }));
  const duplicateItem = (cat: string, idx: number) => update(p => {
    const arr = [...(p as Record<string, unknown[]>)[cat]];
    arr.splice(idx + 1, 0, { ...(arr[idx] as object) });
    return { ...p, [cat]: arr };
  });

  if (loading || !siteData) {
    return (
      <div style={{ background: "#050505", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF3CF", fontFamily: "'Barlow',sans-serif" }}>
        {loading ? "Carregando cardápio…" : "Não foi possível carregar o cardápio."}
      </div>
    );
  }

  const ctxVal: EditCtxType = {
    editMode, siteData, showToast, updateInstitutional, updateHero, updateContact,
    updateCategory, updateItem, addItem, removeItem, duplicateItem,
  };

  return (
    <EditCtx.Provider value={ctxVal}>
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Barlow',sans-serif", color: C.cream }}>
        <style>{globalStyles}</style>
        <NeonBg />
        <input type="file" ref={fileInputRef} accept=".json" style={{ display: "none" }} onChange={e => {
          const file = e.target.files?.[0]; if (!file) return;
          const reader = new FileReader();
          reader.onload = ev => {
            try { const data = JSON.parse(ev.target?.result as string) as SiteData; setSiteData(data); saveMenuData(data); showToast("Cardápio importado."); }
            catch { showToast("Erro ao importar JSON."); }
          };
          reader.readAsText(file); e.target.value = "";
        }} />

        {editMode && (
          <AdminBar
            onSave={() => { saveMenuData(siteData); syncMenuJsonFile(siteData); showToast("Salvo no JSON."); }}
            onExit={() => setEditMode(false)}
            onRestore={async () => {
              if (!confirm("Restaurar cardápio original?")) return;
              try { setSiteData(await resetMenuData()); setEditMode(false); showToast("Restaurado."); }
              catch { showToast("Erro ao restaurar."); }
            }}
            onExport={() => { downloadMenuJson(siteData); showToast("JSON exportado."); }}
            onImport={() => fileInputRef.current?.click()}
            onPrint={() => window.print()}
          />
        )}

        <Nav onEditClick={() => setShowLogin(true)} editMode={editMode} />
        <Hero />

        <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pb-20 space-y-20">
          <ItemGridSection id="lanches" catKey="lanches" icon={<Utensils size={26} strokeWidth={1.5}/>} />
          <div className="divider-section"/>
          <ItemGridSection id="porcoes" catKey="porcoes" icon={<Flame size={24} strokeWidth={1.5}/>} chipClass="chip-orange" cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
          <div className="divider-section"/>
          <ItemGridSection id="executivos" catKey="executivos" icon={<ChefHat size={24} strokeWidth={1.5}/>} chipClass="chip-yellow" cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
          <div className="divider-section"/>
          <ItemGridSection id="alacarte" catKey="alacarte" icon={<Wine size={24} strokeWidth={1.5}/>} chipClass="chip-orange" cols="grid-cols-1 sm:grid-cols-2" />
          <div className="divider-section"/>
          <BebidasSection />
          <WelcomeBanner />
        </main>

        <Footer />
        {showLogin && <LoginModal onLogin={() => { setShowLogin(false); setEditMode(true); showToast("Modo edição ativado."); }} onClose={() => setShowLogin(false)} />}
        {toastMsg && <div className="toast-bar no-print"><CheckCircle size={14}/>{toastMsg}</div>}
      </div>
    </EditCtx.Provider>
  );
}
