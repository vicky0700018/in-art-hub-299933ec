import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useStore, slugify } from "@/lib/store";
import type { Collection } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, Panel, Empty, ImagePicker } from "@/components/admin/kit";
import { Modal, Confirm, Field, TextArea, SafeImg, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/collections")({ component: Page });

function Page() {
  const { collections, products, set, toast } = useStore();
  const [q, setQ] = useState(""); const [edit, setEdit] = useState<Collection | null>(null); const [del, setDel] = useState<Collection | null>(null);
  const list = collections.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <AdminPage title="Collections" subtitle={`${collections.length} collections`} action={<button className={btn.small} onClick={() => setEdit({ id: "", name: "", banner: "img:hero", description: "", productIds: [] })}><Plus className="h-3.5 w-3.5" /> Create Collection</button>}>
      <Toolbar><SearchBox value={q} onChange={setQ} placeholder="Search collections" /></Toolbar>
      {list.length === 0 ? <Empty text="No collections yet." /> : (
        <div className="grid gap-5 md:grid-cols-2">{list.map((c) => (
          <Panel key={c.id} className="overflow-hidden">
            <div className="relative"><SafeImg src={c.banner} alt={c.name} className="aspect-[21/9] w-full object-cover" /><div className="bg-hero-overlay absolute inset-0" /><h3 className="absolute bottom-4 left-5 right-5 truncate text-3xl text-primary-foreground">{c.name}</h3></div>
            <div className="p-5"><p className="line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">{c.productIds.slice(0, 6).map((id) => { const p = products.find((x) => x.id === id); return p ? <SafeImg key={id} src={p.images[0]} alt={p.name} className="h-10 w-10 shrink-0 rounded-full border-2 border-card object-cover" /> : null; })}<span className="pl-4 text-xs text-muted-foreground self-center">{c.productIds.length} products</span></div>
                <div className="flex gap-1"><button aria-label="Edit collection" onClick={() => setEdit(c)} className="rounded-full p-2 hover:bg-muted"><Pencil className="h-4 w-4" /></button><button aria-label="Delete collection" onClick={() => setDel(c)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button></div>
              </div></div>
          </Panel>))}</div>
      )}
      {edit && <ColForm initial={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} text={`Delete the collection “${del?.name}”? Its products stay in the shop.`} onClose={() => setDel(null)} onConfirm={() => { if (del) { set("collections", (cs) => cs.filter((c) => c.id !== del.id)); toast("Collection deleted"); } }} />
    </AdminPage>
  );
}

function ColForm({ initial, onClose }: { initial: Collection; onClose: () => void }) {
  const { collections, products, set, toast } = useStore();
  const [c, setC] = useState(initial); const isNew = !initial.id;
  const toggle = (id: string) => setC({ ...c, productIds: c.productIds.includes(id) ? c.productIds.filter((x) => x !== id) : [...c.productIds, id] });
  return (
    <Modal open onClose={onClose} wide title={isNew ? "Create Collection" : "Edit Collection"}>
      <form className="grid gap-4 p-6 md:grid-cols-2" onSubmit={(e) => { e.preventDefault();
        if (!c.name.trim()) { toast("Collection name is required", "error"); return; }
        if (isNew) { let id = slugify(c.name); while (collections.some((x) => x.id === id)) id += "-2"; set("collections", (cs) => [...cs, { ...c, id }]); toast("Collection created"); }
        else { set("collections", (cs) => cs.map((x) => (x.id === c.id ? c : x))); toast("Collection updated"); }
        onClose(); }}>
        <div className="space-y-4"><Field label="Collection title" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /><TextArea label="Description" value={c.description} onChange={(e) => setC({ ...c, description: e.target.value })} /><ImagePicker label="Collection banner" value={c.banner} onChange={(v) => setC({ ...c, banner: v })} /></div>
        <div><span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">Assign products ({c.productIds.length})</span>
          <div className="max-h-96 space-y-1 overflow-y-auto rounded-xl border border-border p-2">{products.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-muted"><input type="checkbox" checked={c.productIds.includes(p.id)} onChange={() => toggle(p.id)} className="accent-accent" /><SafeImg src={p.images[0]} alt="" className="h-9 w-9 shrink-0 rounded-md object-cover" /><span className="truncate text-sm">{p.name}</span></label>
          ))}</div></div>
        <div className="flex justify-end gap-3 md:col-span-2"><button type="button" className={btn.smallOutline} onClick={onClose}>Cancel</button><button className={btn.small}>Save</button></div>
      </form>
    </Modal>
  );
}
