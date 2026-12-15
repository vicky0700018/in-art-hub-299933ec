import { useState, type ReactNode } from "react";
import { Search, Upload, Inbox } from "lucide-react";
import { useStore, readFileAsDataUrl } from "@/lib/store";
import { IMAGE_KEYS } from "@/lib/images";
import { SafeImg, btn } from "@/components/site/ui";

export function AdminPage({ title, subtitle, action, children }: { title: string; subtitle?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="animate-page">
      <div className="mb-8 grid gap-4 sm:flex sm:items-end sm:justify-between">
        <div className="min-w-0"><h1 className="text-4xl font-medium text-primary">{title}</h1>{subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}</div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = "Search…" }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="relative block w-full sm:w-72">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input aria-label={placeholder} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-full border border-input bg-card py-2.5 pl-10 pr-4 text-sm outline-hidden focus:border-accent" />
    </label>
  );
}

export function FilterSelect({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="rounded-full border border-input bg-card px-4 py-2.5 text-sm outline-hidden focus:border-accent">
      {options.map((o) => <option key={o} value={o}>{o === "All" ? `${label}: All` : o}</option>)}
    </select>
  );
}

export function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>;
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-border bg-card shadow-soft ${className}`}>{children}</div>;
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <Panel className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead><tr className="border-b border-border bg-muted/50">{head.map((h, i) => <th key={i} className="px-4 py-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </Panel>
  );
}
export const td = "px-4 py-3 align-middle";

export function Empty({ text, action }: { text: string; action?: ReactNode }) {
  return (
    <Panel className="flex flex-col items-center px-6 py-16 text-center">
      <Inbox className="h-10 w-10 text-accent" />
      <p className="mt-3 text-muted-foreground">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </Panel>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-sm">
      <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-accent" : "bg-border"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-soft transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
      </button>
      <span>{label}</span>
    </label>
  );
}

const STATUS_TONE: Record<string, string> = {
  Pending: "bg-secondary text-secondary-foreground", New: "bg-secondary text-secondary-foreground",
  Processing: "bg-accent/15 text-accent", "In Progress": "bg-accent/15 text-accent",
  Shipped: "bg-chart-2/15 text-chart-2", Delivered: "bg-chart-2/20 text-chart-2", Resolved: "bg-chart-2/20 text-chart-2",
  Cancelled: "bg-destructive/10 text-destructive", "Out of stock": "bg-destructive/10 text-destructive", "In stock": "bg-chart-2/15 text-chart-2",
};
export function Pill({ children }: { children: string }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${STATUS_TONE[children] ?? "bg-muted text-muted-foreground"}`}>{children}</span>;
}

/** Pick a built-in image, upload one (kept in this browser) or paste an image link. */
export function ImagePicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const { toast } = useStore();
  const [showLib, setShowLib] = useState(false);
  return (
    <div>
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-3">
        <SafeImg src={value} alt={`${label} preview`} className="h-20 w-20 rounded-xl object-cover" />
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btn.smallOutline} onClick={() => setShowLib((s) => !s)}>Choose from library</button>
          <label className={`${btn.smallOutline} cursor-pointer`}>
            <Upload className="h-3.5 w-3.5" /> Upload
            <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
              const f = e.target.files?.[0]; if (!f) return;
              if (f.size > 1_500_000) { toast("Please choose an image under 1.5 MB", "error"); return; }
              onChange(await readFileAsDataUrl(f)); toast("Image uploaded");
            }} />
          </label>
        </div>
      </div>
      <input aria-label={`${label} link`} placeholder="…or paste an image link (https://)" value={value.startsWith("data:") || value.startsWith("img:") ? "" : value}
        onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-xl border border-input bg-card px-3 py-2 text-xs outline-hidden focus:border-accent" />
      {showLib && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8">
          {IMAGE_KEYS.map((k) => (
            <button type="button" key={k} onClick={() => { onChange(k); setShowLib(false); }} aria-label={`Use image ${k.slice(4)}`}
              className={`overflow-hidden rounded-lg ring-2 ${value === k ? "ring-accent" : "ring-transparent"}`}>
              <SafeImg src={k} alt="" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const listToText = (a: string[]) => a.join(", ");
export const textToList = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
