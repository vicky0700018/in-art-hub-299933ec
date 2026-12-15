import { Link } from "@tanstack/react-router";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { discountPct, inr, type Product } from "@/lib/data";
import { SafeImg, Stars, Modal, btn } from "./ui";

export function ProductCard({ p }: { p: Product }) {
  const { addToCart, toggleWishlist, wishlist, categories } = useStore();
  const [quick, setQuick] = useState(false);
  const off = discountPct(p);
  const cat = categories.find((c) => c.id === p.category)?.name ?? p.category;
  const wished = wishlist.includes(p.id);
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <Link to="/product/$id" params={{ id: p.id }} aria-label={p.name}>
          <SafeImg src={p.images[0]} alt={p.name} className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
          {p.images[1] && <SafeImg src={p.images[1]} alt="" className="absolute inset-0 h-full w-full object-cover !opacity-0 transition-opacity duration-700 group-hover:!opacity-100" />}
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {off > 0 && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">−{off}%</span>}
          {!p.inStock && <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground">Out of stock</span>}
        </div>
        <button onClick={() => toggleWishlist(p.id)} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} className="absolute right-3 top-3 rounded-full bg-card/90 p-2.5 shadow-soft transition hover:scale-110">
          <Heart className={`h-4 w-4 ${wished ? "fill-accent text-accent" : "text-foreground"}`} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-500 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button onClick={() => addToCart(p.id)} disabled={!p.inStock} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-medium text-primary-foreground transition hover:bg-accent disabled:opacity-60">
            <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
          </button>
          <button onClick={() => setQuick(true)} aria-label={`Quick view ${p.name}`} className="rounded-full bg-card p-2.5 text-foreground transition hover:bg-secondary"><Eye className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{cat}</p>
        <Link to="/product/$id" params={{ id: p.id }} className="mt-1 font-display text-xl leading-tight text-primary transition hover:text-accent">{p.name}</Link>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground"><Stars value={p.rating} size={12} /> {p.rating} · demo rating</div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-medium text-foreground">{inr(p.price)}</span>
          {off > 0 && <span className="text-sm text-muted-foreground line-through">{inr(p.originalPrice)}</span>}
        </div>
        <Link to="/product/$id" params={{ id: p.id }} className="mt-3 text-xs font-medium uppercase tracking-widest text-accent underline-offset-4 hover:underline">View Details</Link>
      </div>
      <Modal open={quick} onClose={() => setQuick(false)} wide title={p.name}>
        <div className="grid gap-5 p-4 sm:gap-6 sm:p-6 md:grid-cols-2">
          <SafeImg src={p.images[0]} alt={p.name} className="aspect-[4/3] max-h-[42dvh] w-full rounded-xl object-cover md:aspect-[4/5] md:max-h-none" />
          <div className="flex flex-col justify-between">
            <div>
              <p className="eyebrow">{cat}</p>
              <div className="mt-2 flex items-baseline gap-3 sm:mt-3"><span className="text-xl font-medium sm:text-2xl">{inr(p.price)}</span>{off > 0 && <span className="text-sm text-muted-foreground line-through sm:text-base">{inr(p.originalPrice)}</span>}</div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4">{p.description}</p>
              <p className="mt-3 text-sm sm:mt-4"><span className="text-muted-foreground">Sizes:</span> {p.sizes.join(", ")}</p>
              <p className="mt-1 text-sm"><span className="text-muted-foreground">Finishes:</span> {p.variants.join(", ")}</p>
              <p className={`mt-3 text-sm font-medium ${p.inStock ? "text-success" : "text-destructive"}`}>{p.inStock ? "In stock" : "Out of stock"}</p>
            </div>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              <button className={`${btn.primary} w-full sm:w-auto`} disabled={!p.inStock} onClick={() => { addToCart(p.id); setQuick(false); }}>Add to Cart</button>
              <Link to="/product/$id" params={{ id: p.id }} onClick={() => setQuick(false)} className={`${btn.outline} w-full sm:w-auto`}>Full Details</Link>
            </div>
          </div>
        </div>
      </Modal>
    </article>
  );
}
