import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Menu, ShoppingBag, X, Instagram, Phone, Facebook, Youtube, Lock } from "lucide-react";
import { useStore } from "@/lib/store";
import { SafeImg } from "./ui";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Logo({ light }: { light?: boolean }) {
  const { settings } = useStore();
  if (settings.logo) return <SafeImg src={settings.logo} alt={settings.businessName} className="h-10 w-auto object-contain" />;
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent font-display text-lg text-accent">IA</span>
      <span className="leading-none">
        <span className={`block font-display text-xl tracking-wide ${light ? "text-primary-foreground" : "text-primary"}`}>IN ART HUB</span>
        <span className="block text-[9px] uppercase tracking-[0.35em] text-accent">LLP · Art & Décor</span>
      </span>
    </span>
  );
}

export function Header() {
  const { cart, wishlist, home } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const count = cart.reduce((s, l) => s + l.qty, 0);
  return (
    <>
      {home.promoVisible && (
        <div className="bg-primary px-4 py-2 text-center text-[11px] uppercase tracking-[0.2em] text-primary-foreground/90">
          {home.promoText} <span className="text-accent">· Demo website</span>
        </div>
      )}
      <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-border bg-background/90 shadow-soft backdrop-blur-md" : "border-transparent bg-background"}`}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link to="/" aria-label="IN ART HUB home"><Logo /></Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
                className="relative py-2 text-sm tracking-wide text-foreground/80 transition hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:after:w-full data-[status=active]:text-primary data-[status=active]:after:w-full">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link to="/wishlist" aria-label="Wishlist" className="relative rounded-full p-2.5 transition hover:bg-muted">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-accent-foreground">{wishlist.length}</span>}
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative rounded-full p-2.5 transition hover:bg-muted">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-accent-foreground">{count}</span>}
            </Link>
            <button className="rounded-full p-2.5 transition hover:bg-muted lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <div className={`grid overflow-hidden transition-all duration-500 lg:hidden ${open ? "grid-rows-[1fr] border-t border-border" : "grid-rows-[0fr]"}`}>
          <nav className="min-h-0" aria-label="Mobile">
            <div className="flex flex-col px-5 py-3">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="border-b border-border/60 py-3.5 font-display text-xl text-foreground data-[status=active]:text-accent">{n.label}</Link>
              ))}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  const { settings, categories } = useStore();
  const socials = [
    { href: settings.instagram, Icon: Instagram, label: "Instagram" },
    { href: settings.facebook, Icon: Facebook, label: "Facebook" },
    { href: settings.youtube, Icon: Youtube, label: "YouTube" },
  ];
  return (
    <footer className="bg-primary text-primary-foreground/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">{settings.footerText}</p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ href, Icon, label }) => (
              <a key={label} href={href || "#"} onClick={(e) => { if (!href) e.preventDefault(); }} target={href ? "_blank" : undefined} rel="noreferrer" aria-label={href ? label : `${label} (link not set yet)`} title={href ? label : `${label} link not set yet`}
                className="rounded-full border border-primary-foreground/20 p-2.5 transition hover:border-accent hover:text-accent"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-xl text-primary-foreground">Quick Links</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li><Link to="/shop" className="hover:text-accent">Shop All</Link></li>
            <li><Link to="/collections" className="hover:text-accent">Collections</Link></li>
            <li><Link to="/wishlist" className="hover:text-accent">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-accent">Cart</Link></li>
            <li><Link to="/about" className="hover:text-accent">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Customization Enquiry</Link></li>
            <li><Link to="/admin/login" className="inline-flex items-center gap-1.5 hover:text-accent"><Lock className="h-3 w-3" /> Admin Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl text-primary-foreground">Categories</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {categories.map((c) => <li key={c.id}><Link to="/shop" search={{ cat: c.id }} className="hover:text-accent">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl text-primary-foreground">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li><span className="block text-[11px] uppercase tracking-widest text-accent">Address</span>{settings.address || "To be updated"}</li>
            <li><span className="block text-[11px] uppercase tracking-widest text-accent">Phone</span>{settings.phone || "To be updated"}</li>
            <li><span className="block text-[11px] uppercase tracking-widest text-accent">Email</span>{settings.email || "To be updated"}</li>
            <li className="text-xs">LLPIN: ADB-2911 · ROC Nagpur</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} {settings.businessName}. All rights reserved. Demo website — no real orders are processed.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>
  );
}

export function FloatingButtons() {
  const { settings, toast } = useStore();
  if (!settings.showFloating) return null;
  const wa = settings.whatsapp.replace(/\D/g, "");
  const items = [
    { label: "Instagram", href: settings.instagram, Icon: Instagram, cls: "bg-[linear-gradient(45deg,oklch(0.75_0.17_70),oklch(0.6_0.24_15),oklch(0.5_0.22_310))]" },
    { label: "WhatsApp", href: wa ? `https://wa.me/${wa}` : "", Icon: WhatsAppIcon, cls: "bg-[oklch(0.68_0.17_150)]" },
    { label: "Call", href: settings.phone ? `tel:${settings.phone.replace(/\s/g, "")}` : "", Icon: Phone, cls: "bg-accent" },
  ];
  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col gap-3 md:bottom-8 md:right-6">
      {items.map(({ label, href, Icon, cls }, i) => (
        <a key={label} href={href || "#"} target={href && !href.startsWith("tel:") ? "_blank" : undefined} rel="noreferrer"
          onClick={(e) => { if (!href) { e.preventDefault(); toast(`${label} link will be added once contact details are provided`, "error"); } }}
          aria-label={label} style={{ animationDelay: `${i * 120}ms` }}
          className={`animate-fade-up group relative flex h-12 w-12 items-center justify-center rounded-full text-primary-foreground shadow-luxe transition-all duration-300 hover:-translate-y-1 hover:scale-110 md:h-14 md:w-14 ${cls}`}>
          <Icon className="h-5 w-5 md:h-6 md:w-6" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs opacity-0 transition group-hover:opacity-100">{label}</span>
        </a>
      ))}
    </div>
  );
}
