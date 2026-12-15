import { useEffect, useRef, useState, type ReactNode, type ImgHTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from "react";
import { createPortal } from "react-dom";
import { Star, X, ImageOff } from "lucide-react";
import { img } from "@/lib/images";

export const btn = {
  primary: "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-all duration-300 hover:bg-accent hover:shadow-luxe disabled:opacity-50",
  gold: "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium tracking-wide text-accent-foreground transition-all duration-300 hover:brightness-110 hover:shadow-luxe",
  outline: "inline-flex items-center justify-center gap-2 rounded-full border border-primary/80 px-7 py-3 text-sm font-medium tracking-wide text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground",
  ghostLight: "inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/60 px-7 py-3 text-sm font-medium tracking-wide text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:bg-primary-foreground hover:text-primary",
  small: "inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:bg-accent disabled:opacity-50",
  smallOutline: "inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition hover:border-accent hover:text-accent",
};

export function SafeImg({ src, alt, className = "", eager, ...rest }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string | undefined; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-muted text-muted-foreground ${className}`} role="img" aria-label={alt}>
        <ImageOff className="h-6 w-6 opacity-50" />
      </div>
    );
  }
  return (
    <img
      src={img(src)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})}
      onError={() => setFailed(true)} onLoad={() => setLoaded(true)}
      className={`${className} bg-muted transition-opacity duration-700 ${loaded || eager ? "opacity-100" : "opacity-0"}`}
      ref={(el) => { if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true); }}
      {...rest}
    />
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-12 ${center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-medium text-primary md:text-5xl">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image: string }) {
  return (
    <section className="relative flex h-[42vh] min-h-[320px] items-end overflow-hidden">
      <SafeImg src={image} alt="" eager className="animate-ken absolute inset-0 h-full w-full object-cover" />
      <div className="bg-hero-overlay absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 md:px-8">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="animate-fade-up mt-3 text-5xl font-medium text-primary-foreground md:text-6xl">{title}</h1>
        {text && <p className="animate-fade-up mt-3 max-w-xl text-primary-foreground/80">{text}</p>}
      </div>
    </section>
  );
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} style={{ width: size, height: size }} className={i <= Math.round(value) ? "fill-accent text-accent" : "text-border"} />
      ))}
    </span>
  );
}

export function Modal({ open, onClose, children, wide, title }: { open: boolean; onClose: () => void; children: ReactNode; wide?: boolean; title?: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Close" className="animate-page fixed inset-0 bg-primary/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`animate-fade-up relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-2xl bg-card shadow-luxe ${wide ? "max-w-4xl" : "max-w-lg"}`}>
        <button onClick={onClose} aria-label="Close dialog" className="absolute right-3 top-3 z-20 rounded-full bg-card/90 p-2 text-foreground shadow-soft transition hover:bg-muted sm:right-4 sm:top-4"><X className="h-4 w-4" /></button>
        {title && <h3 className="shrink-0 border-b border-border px-4 py-4 pr-12 text-xl font-medium sm:px-6 sm:py-5 sm:pr-14 sm:text-2xl">{title}</h3>}
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function Confirm({ open, text, onConfirm, onClose }: { open: boolean; text: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Please confirm">
      <div className="p-6">
        <p className="text-muted-foreground">{text}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button className={btn.smallOutline} onClick={onClose}>Cancel</button>
          <button className="inline-flex items-center rounded-full bg-destructive px-4 py-2 text-xs font-medium text-destructive-foreground" onClick={() => { onConfirm(); onClose(); }}>Delete</button>
        </div>
      </div>
    </Modal>
  );
}

const fieldCls = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground/70 focus:border-accent focus:ring-3 focus:ring-accent/15";

export function Field({ label, error, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string | undefined }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <input className={fieldCls} {...p} />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
export function TextArea({ label, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <textarea className={`${fieldCls} min-h-28`} {...p} />
    </label>
  );
}
export function SelectField({ label, children, ...p }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <select className={fieldCls} {...p}>{children}</select>
    </label>
  );
}

export function DemoBadge({ className = "" }: { className?: string }) {
  return <span className={`inline-flex rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-secondary-foreground ${className}`}>Demo</span>;
}

export const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
export const validPhone = (s: string) => /^[0-9+\-\s]{10,15}$/.test(s.trim());
