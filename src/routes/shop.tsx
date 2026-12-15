import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHero, btn } from "@/components/site/ui";
import { meta } from "@/lib/seo";

const schema = z.object({
  q: z.string().optional(),
  cat: z.string().optional(),
  sort: z.string().optional(),
  max: z.number().optional(),
  stock: z.boolean().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: schema,
  head: () => meta("Shop", "Shop frames, wooden wall designs, canvas paintings, panels and home décor."),
  component: Shop,
});

const PRICE_STEPS = [3000, 5000, 8000, 12000, 20000];

function Shop() {
  const { products, categories } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const q = search.q ?? "";
  const sort = search.sort ?? "newest";
  const upd = (patch: Partial<z.infer<typeof schema>>) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });

  const list = useMemo(() => {
    let l = products.filter((p) =>
      (!search.cat || p.category === search.cat) &&
      (!search.max || p.price <= search.max) &&
      (!search.stock || p.inStock) &&
      (!q || `${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase())));
    l = [...l].sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.createdAt.localeCompare(a.createdAt));
    return l;
  }, [products, search.cat, search.max, search.stock, q, sort]);

  const catName = categories.find((c) => c.id === search.cat)?.name;

  const Filters = (
    <div className="space-y-8">
      <div>
        <h4 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">Category</h4>
        <ul className="space-y-1">
          <li><button onClick={() => upd({ cat: undefined })} className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${!search.cat ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>All Products</button></li>
          {categories.map((c) => (
            <li key={c.id}><button onClick={() => upd({ cat: c.id })} className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${search.cat === c.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
              {c.name} <span className="float-right opacity-60">{products.filter((p) => p.category === c.id).length}</span></button></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">Price</h4>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => upd({ max: undefined })} className={`rounded-full border px-3 py-1.5 text-xs ${!search.max ? "border-accent bg-accent text-accent-foreground" : "border-border"}`}>Any</button>
          {PRICE_STEPS.map((m) => <button key={m} onClick={() => upd({ max: m })} className={`rounded-full border px-3 py-1.5 text-xs ${search.max === m ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent"}`}>Under ₹{m.toLocaleString("en-IN")}</button>)}
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-[var(--accent)]" checked={!!search.stock} onChange={(e) => upd({ stock: e.target.checked || undefined })} /> In stock only</label>
    </div>
  );

  return (
    <>
      <PageHero eyebrow="The shop" title={catName ?? "All Products"} text="Demo catalogue with sample pricing in Indian Rupees." image="img:frames" />
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => upd({ q: e.target.value || undefined })} placeholder="Search frames, canvas, panels…" aria-label="Search products" className="w-full rounded-full border border-input bg-card py-3 pl-11 pr-4 text-sm outline-hidden focus:border-accent" />
          </div>
          <div className="flex gap-3">
            <button className={`${btn.smallOutline} lg:hidden`} onClick={() => setShowFilters(true)}><SlidersHorizontal className="h-3.5 w-3.5" /> Filters</button>
            <select aria-label="Sort products" value={sort} onChange={(e) => upd({ sort: e.target.value })} className="rounded-full border border-input bg-card px-4 py-3 text-sm outline-hidden focus:border-accent">
              <option value="newest">Newest</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">{Filters}</aside>
          <div>
            <p className="mb-6 text-sm text-muted-foreground">{list.length} product{list.length === 1 ? "" : "s"}</p>
            {list.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border py-20 text-center">
                <h3 className="text-3xl">No products found</h3>
                <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear the filters.</p>
                <Link to="/shop" className={`${btn.primary} mt-6`}>Clear filters</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
                {list.map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
      {showFilters && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button aria-label="Close filters" className="absolute inset-0 bg-primary/50" onClick={() => setShowFilters(false)} />
          <div className="animate-page absolute inset-y-0 left-0 w-80 max-w-[85%] overflow-y-auto bg-background p-6">
            <div className="mb-6 flex items-center justify-between"><h3 className="text-2xl">Filters</h3><button aria-label="Close" onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></button></div>
            {Filters}
          </div>
        </div>
      )}
    </>
  );
}
