import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Minus, Plus, Truck, ShieldCheck, Brush } from "lucide-react";
import { useStore } from "@/lib/store";
import { discountPct, inr } from "@/lib/data";
import { SafeImg, Stars, btn, Modal } from "@/components/site/ui";
import { ProductCard } from "@/components/site/ProductCard";
import { CustomizationForm } from "@/components/site/Forms";
import { meta } from "@/lib/seo";

export const Route = createFileRoute("/product/$id")({
  head: () => meta("Product", "Product details at IN ART HUB LLP."),
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { products, categories, addToCart, toggleWishlist, wishlist, hydrated } = useStore();
  const navigate = useNavigate();
  const p = products.find((x) => x.id === id);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState("");
  const [variant, setVariant] = useState("");
  const [qty, setQty] = useState(1);
  const [enquire, setEnquire] = useState(false);
  useEffect(() => { setActive(0); setSize(p?.sizes[0] ?? ""); setVariant(p?.variants[0] ?? ""); setQty(1); }, [p?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) {
    return (
      <div className="mx-auto max-w-xl px-5 py-32 text-center">
        <h1 className="text-5xl">{hydrated ? "Product not found" : "Loading…"}</h1>
        {hydrated && <><p className="mt-3 text-muted-foreground">This product may have been removed.</p><Link to="/shop" className={`${btn.primary} mt-8`}>Back to Shop</Link></>}
      </div>
    );
  }
  const off = discountPct(p);
  const cat = categories.find((c) => c.id === p.category);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category && x.featured)).slice(0, 4);
  const wished = wishlist.includes(p.id);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <nav className="mb-8 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-accent">Home</Link> / <Link to="/shop" className="hover:text-accent">Shop</Link> / {cat && <><Link to="/shop" search={{ cat: cat.id }} className="hover:text-accent">{cat.name}</Link> / </>}<span className="text-foreground">{p.name}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          <div className="flex gap-3 md:flex-col">
            {p.images.map((im, i) => (
              <button key={i} onClick={() => setActive(i)} aria-label={`Image ${i + 1}`} className={`h-20 w-16 overflow-hidden rounded-lg border-2 transition md:h-24 md:w-20 ${i === active ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <SafeImg src={im} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="group relative flex-1 overflow-hidden rounded-2xl">
            <SafeImg key={active} src={p.images[active]} alt={p.name} eager className="animate-page aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            {off > 0 && <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">−{off}% off</span>}
          </div>
        </div>
        <div>
          <p className="eyebrow">{cat?.name}</p>
          <h1 className="mt-3 text-4xl leading-tight text-primary md:text-5xl">{p.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><Stars value={p.rating} /> {p.rating} ({p.reviews} demo reviews)</div>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-medium">{inr(p.price)}</span>
            {off > 0 && <><span className="text-lg text-muted-foreground line-through">{inr(p.originalPrice)}</span><span className="text-sm text-accent">Save {inr(p.originalPrice - p.price)}</span></>}
          </div>
          <p className={`mt-2 text-sm font-medium ${p.inStock ? "text-success" : "text-destructive"}`}>{p.inStock ? "● In stock" : "● Out of stock"}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{p.description}</p>

          <div className="mt-8">
            <h4 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">Size</h4>
            <div className="flex flex-wrap gap-2">{p.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={`rounded-full border px-4 py-2 text-sm transition ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>{s}</button>)}</div>
          </div>
          <div className="mt-6">
            <h4 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">Design / Finish</h4>
            <div className="flex flex-wrap gap-2">{p.variants.map((v) => <button key={v} onClick={() => setVariant(v)} className={`rounded-full border px-4 py-2 text-sm transition ${variant === v ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent"}`}>{v}</button>)}</div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-border">
              <button aria-label="Decrease quantity" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center" aria-label="Quantity">{qty}</span>
              <button aria-label="Increase quantity" className="p-3" onClick={() => setQty((q) => Math.min(20, q + 1))}><Plus className="h-4 w-4" /></button>
            </div>
            <button className={btn.primary} disabled={!p.inStock} onClick={() => addToCart(p.id, size, variant, qty)}>Add to Cart</button>
            <button className={btn.gold} disabled={!p.inStock} onClick={() => { addToCart(p.id, size, variant, qty); navigate({ to: "/checkout" }); }}>Buy Now</button>
            <button onClick={() => toggleWishlist(p.id)} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} className="rounded-full border border-border p-3 transition hover:border-accent"><Heart className={`h-5 w-5 ${wished ? "fill-accent text-accent" : ""}`} /></button>
          </div>

          {p.customizable && (
            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-secondary/60 p-5">
              <Brush className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div className="flex-1"><p className="font-medium">This product can be customised</p><p className="text-sm text-muted-foreground">Share your preferred size, design or reference image.</p></div>
              <button className={btn.small} onClick={() => setEnquire(true)}>Customise</button>
            </div>
          )}
          <div className="mt-8 grid gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:grid-cols-2">
            <p className="flex items-center gap-2"><Truck className="h-4 w-4 text-accent" /> Delivery details shared on order confirmation</p>
            <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Demo store — no real payment</p>
          </div>
        </div>
      </div>
      <section className="mt-24">
        <h2 className="mb-8 text-4xl">You may also like</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
      </section>
      <Modal open={enquire} onClose={() => setEnquire(false)} wide title={`Customise: ${p.name}`}>
        <div className="p-4 md:p-6"><CustomizationForm defaultType={cat?.name ?? ""} /></div>
      </Modal>
    </div>
  );
}
