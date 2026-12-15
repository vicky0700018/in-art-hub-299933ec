import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useStore, slugify } from "@/lib/store";
import type { Category } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, Panel, Empty, Toggle, ImagePicker } from "@/components/admin/kit";
import { Modal, Confirm, Field, TextArea, SafeImg, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/categories")({ component: Page });

function Page() {
  const { categories, products, set, toast } = useStore();
  const [q, setQ] = useState(""); const [edit, setEdit] = useState<Category | null>(null); const [del, setDel] = useState<Category | null>(null);
  const list = categories.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
  const count = (id: string) => products.filter((p) => p.category === id).length;
  return (
    <AdminPage title="Categories" subtitle={`${categories.length} categories`} action={<button className={btn.small} onClick={() => setEdit({ id: "", name: "", image: "img:decor", description: "", featured: true })}><Plus className="h-3.5 w-3.5" /> Add Category</button>}>
      <Toolbar><SearchBox value={q} onChange={setQ} placeholder="Search categories" /></Toolbar>
      {list.length === 0 ? <Empty text="No categories found." /> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{list.map((c) => (
          <Panel key={c.id} className="overflow-hidden">
            <SafeImg src={c.image} alt={c.name} className="aspect-[16/9] w-full object-cover" />
            <div className="p-5"><div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3"><h3 className="truncate text-2xl">{c.name}</h3>
              <div className="flex gap-1"><button aria-label="Edit category" onClick={() => setEdit(c)} className="rounded-full p-2 hover:bg-muted"><Pencil className="h-4 w-4" /></button><button aria-label="Delete category" onClick={() => setDel(c)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button></div></div>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
              <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{count(c.id)} products{c.featured ? " · Featured on homepage" : ""}</p></div>
          </Panel>))}</div>
      )}
      {edit && <CatForm initial={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} text={del && count(del.id) ? `“${del.name}” has ${count(del.id)} products. They will stay but show no category until reassigned. Delete anyway?` : `Delete “${del?.name}”?`} onClose={() => setDel(null)} onConfirm={() => { if (del) { set("categories", (cs) => cs.filter((c) => c.id !== del.id)); toast("Category deleted"); } }} />
    </AdminPage>
  );
}

function CatForm({ initial, onClose }: { initial: Category; onClose: () => void }) {
  const { categories, set, toast } = useStore();
  const [c, setC] = useState(initial); const isNew = !initial.id;
  return (
    <Modal open onClose={onClose} title={isNew ? "Add Category" : "Edit Category"}>
      <form className="space-y-4 p-6" onSubmit={(e) => { e.preventDefault();
        if (!c.name.trim()) { toast("Category name is required", "error"); return; }
        if (isNew) { let id = slugify(c.name); while (categories.some((x) => x.id === id)) id += "-2"; set("categories", (cs) => [...cs, { ...c, id }]); toast("Category added"); }
        else { set("categories", (cs) => cs.map((x) => (x.id === c.id ? c : x))); toast("Category updated"); }
        onClose(); }}>
        <Field label="Name" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} />
        <TextArea label="Description" value={c.description} onChange={(e) => setC({ ...c, description: e.target.value })} />
        <ImagePicker label="Category image" value={c.image} onChange={(v) => setC({ ...c, image: v })} />
        <Toggle label="Show in homepage featured categories" checked={c.featured} onChange={(v) => setC({ ...c, featured: v })} />
        <div className="flex justify-end gap-3"><button type="button" className={btn.smallOutline} onClick={onClose}>Cancel</button><button className={btn.small}>Save</button></div>
      </form>
    </Modal>
  );
}
