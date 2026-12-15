import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2, Eye, Star, X } from "lucide-react";
import { useStore, slugify } from "@/lib/store";
import { inr, discountPct, type Product } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, FilterSelect, Table, td, Empty, Toggle, Pill, ImagePicker, listToText, textToList } from "@/components/admin/kit";
import { Modal, Confirm, Field, TextArea, SelectField, SafeImg, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/products")({ component: Page });

const blank = (cat: string): Product => ({ id: "", name: "", category: cat, price: 0, originalPrice: 0, images: ["img:decor"], description: "", sizes: ["Standard"], variants: ["Standard"], rating: 4.5, reviews: 0, inStock: true, featured: false, customizable: false, createdAt: "" });

function Page() {
  const { products, categories, set, toast } = useStore();
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [stock, setStock] = useState("All");
  const [edit, setEdit] = useState<Product | null>(null); const [del, setDel] = useState<Product | null>(null);
  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;
  const list = products.filter((p) => (!q || p.name.toLowerCase().includes(q.toLowerCase())) && (cat === "All" || catName(p.category) === cat) && (stock === "All" || (stock === "In stock") === p.inStock));
  const patch = (id: string, ch: Partial<Product>) => set("products", (ps) => ps.map((p) => (p.id === id ? { ...p, ...ch } : p)));
  return (
    <AdminPage title="Products" subtitle={`${products.length} products`} action={<button className={btn.small} onClick={() => setEdit(blank(categories[0]?.id ?? ""))}><Plus className="h-3.5 w-3.5" /> Add Product</button>}>
      <Toolbar><SearchBox value={q} onChange={setQ} placeholder="Search products" /><FilterSelect label="Category" value={cat} onChange={setCat} options={["All", ...categories.map((c) => c.name)]} /><FilterSelect label="Availability" value={stock} onChange={setStock} options={["All", "In stock", "Out of stock"]} /></Toolbar>
      {list.length === 0 ? <Empty text="No products match your filters." /> : (
        <Table head={["Product", "Category", "Price", "Discount", "Availability", "Featured", ""]}>
          {list.map((p) => (
            <tr key={p.id} className="hover:bg-muted/30">
              <td className={td}><div className="flex items-center gap-3"><SafeImg src={p.images[0]} alt={p.name} className="h-12 w-12 shrink-0 rounded-lg object-cover" /><span className="font-medium">{p.name}</span></div></td>
              <td className={td}>{catName(p.category)}</td>
              <td className={td}>{inr(p.price)}{p.originalPrice > p.price && <span className="ml-1 text-xs text-muted-foreground line-through">{inr(p.originalPrice)}</span>}</td>
              <td className={td}>{discountPct(p) ? `${discountPct(p)}%` : "—"}</td>
              <td className={td}><button onClick={() => { patch(p.id, { inStock: !p.inStock }); toast("Availability updated"); }}><Pill>{p.inStock ? "In stock" : "Out of stock"}</Pill></button></td>
              <td className={td}><button aria-label={p.featured ? "Unfeature" : "Feature"} onClick={() => { patch(p.id, { featured: !p.featured }); toast(p.featured ? "Removed from featured" : "Marked as featured"); }}><Star className={`h-4 w-4 ${p.featured ? "fill-accent text-accent" : "text-muted-foreground"}`} /></button></td>
              <td className={td}><div className="flex justify-end gap-1">
                <Link to="/product/$id" params={{ id: p.id }} aria-label="View product" className="rounded-full p-2 hover:bg-muted"><Eye className="h-4 w-4" /></Link>
                <button aria-label="Edit product" onClick={() => setEdit(p)} className="rounded-full p-2 hover:bg-muted"><Pencil className="h-4 w-4" /></button>
                <button aria-label="Delete product" onClick={() => setDel(p)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
              </div></td>
            </tr>
          ))}
        </Table>
      )}
      {edit && <ProductForm initial={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} text={`Delete “${del?.name}”? This cannot be undone.`} onClose={() => setDel(null)} onConfirm={() => { if (del) { set("products", (ps) => ps.filter((p) => p.id !== del.id)); set("collections", (cs) => cs.map((c) => ({ ...c, productIds: c.productIds.filter((x) => x !== del.id) }))); toast("Product deleted"); } }} />
    </AdminPage>
  );
}

function ProductForm({ initial, onClose }: { initial: Product; onClose: () => void }) {
  const { categories, products, set, toast } = useStore();
  const [p, setP] = useState(initial);
  const [sizes, setSizes] = useState(listToText(initial.sizes)); const [variants, setVariants] = useState(listToText(initial.variants));
  const isNew = !initial.id;
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!p.name.trim()) { toast("Product name is required", "error"); return; }
    if (!(p.price > 0)) { toast("Enter a price above 0", "error"); return; }
    const out: Product = { ...p, originalPrice: Math.max(p.originalPrice || p.price, p.price), sizes: textToList(sizes).length ? textToList(sizes) : ["Standard"], variants: textToList(variants).length ? textToList(variants) : ["Standard"], images: p.images.filter(Boolean).length ? p.images.filter(Boolean) : ["img:decor"] };
    if (isNew) {
      let id = slugify(p.name); while (products.some((x) => x.id === id)) id = `${id}-${Math.floor(Math.random() * 99)}`;
      set("products", (ps) => [{ ...out, id, createdAt: new Date().toISOString() }, ...ps]); toast("Product added");
    } else { set("products", (ps) => ps.map((x) => (x.id === p.id ? out : x))); toast("Product updated"); }
    onClose();
  };
  const num = (k: "price" | "originalPrice") => (e: React.ChangeEvent<HTMLInputElement>) => setP({ ...p, [k]: Number(e.target.value) || 0 });
  return (
    <Modal open onClose={onClose} wide title={isNew ? "Add Product" : "Edit Product"}>
      <form onSubmit={save} className="grid gap-4 p-6 md:grid-cols-2">
        <Field label="Product name" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />
        <SelectField label="Category" value={p.category} onChange={(e) => setP({ ...p, category: e.target.value })}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</SelectField>
        <Field label="Selling price (₹)" type="number" min={0} value={p.price || ""} onChange={num("price")} />
        <Field label="Original price (₹) — for discount" type="number" min={0} value={p.originalPrice || ""} onChange={num("originalPrice")} />
        <div className="md:col-span-2"><TextArea label="Description" value={p.description} onChange={(e) => setP({ ...p, description: e.target.value })} /></div>
        <Field label="Sizes (comma separated)" value={sizes} onChange={(e) => setSizes(e.target.value)} />
        <Field label="Design variations (comma separated)" value={variants} onChange={(e) => setVariants(e.target.value)} />
        <div className="space-y-4 md:col-span-2">
          {p.images.map((im, i) => (
            <div key={i} className="relative rounded-xl border border-border p-3">
              <ImagePicker label={`Image ${i + 1}${i === 0 ? " (main)" : ""}`} value={im} onChange={(v) => setP({ ...p, images: p.images.map((x, j) => (j === i ? v : x)) })} />
              {p.images.length > 1 && <button type="button" aria-label={`Remove image ${i + 1}`} onClick={() => setP({ ...p, images: p.images.filter((_, j) => j !== i) })} className="absolute right-3 top-3 text-destructive"><X className="h-4 w-4" /></button>}
            </div>
          ))}
          {p.images.length < 6 && <button type="button" className={btn.smallOutline} onClick={() => setP({ ...p, images: [...p.images, "img:decor"] })}><Plus className="h-3.5 w-3.5" /> Add image</button>}
        </div>
        <div className="flex flex-wrap gap-6 md:col-span-2">
          <Toggle label="In stock" checked={p.inStock} onChange={(v) => setP({ ...p, inStock: v })} />
          <Toggle label="Featured on homepage" checked={p.featured} onChange={(v) => setP({ ...p, featured: v })} />
          <Toggle label="Customizable" checked={p.customizable} onChange={(v) => setP({ ...p, customizable: v })} />
        </div>
        <div className="flex justify-end gap-3 md:col-span-2"><button type="button" className={btn.smallOutline} onClick={onClose}>Cancel</button><button className={btn.small}>{isNew ? "Add Product" : "Save Changes"}</button></div>
      </form>
    </Modal>
  );
}
