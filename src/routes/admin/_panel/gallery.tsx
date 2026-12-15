import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import type { GalleryItem } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, FilterSelect, Panel, Empty, ImagePicker } from "@/components/admin/kit";
import { Modal, Confirm, Field, SelectField, SafeImg, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/gallery")({ component: Page });

function Page() {
  const { gallery, galleryCategories, set, toast } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [edit, setEdit] = useState<GalleryItem | null>(null);
  const [del, setDel] = useState<GalleryItem | null>(null);

  const list = gallery.filter((g) =>
    (cat === "All" || g.category === cat) &&
    (!q || `${g.title} ${g.category}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <AdminPage title="Gallery" subtitle={`${gallery.length} inspiration photos`}
      action={<button className={btn.small} onClick={() => setEdit({ id: "", title: "", category: galleryCategories[0] ?? "Art Frames", image: "img:hero" })}><Plus className="h-3.5 w-3.5" /> Add Photo</button>}>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search gallery…" />
        <FilterSelect label="Category" value={cat} onChange={setCat} options={["All", ...galleryCategories]} />
      </Toolbar>
      {list.length === 0 ? <Empty text="No gallery items found." /> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((g) => (
            <Panel key={g.id} className="overflow-hidden">
              <SafeImg src={g.image} alt={g.title} className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-start justify-between gap-2 p-4">
                <div className="min-w-0">
                  <p className="truncate font-medium">{g.title}</p>
                  <p className="text-xs text-muted-foreground">{g.category}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button aria-label="Edit photo" onClick={() => setEdit(g)} className="rounded-full p-1.5 hover:bg-muted"><Pencil className="h-3.5 w-3.5" /></button>
                  <button aria-label="Delete photo" onClick={() => setDel(g)} className="rounded-full p-1.5 text-destructive hover:bg-destructive/10"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}
      {edit && <GalleryForm initial={edit} categories={galleryCategories} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} text={`Delete “${del?.title}” from gallery?`} onClose={() => setDel(null)}
        onConfirm={() => { if (del) { set("gallery", (gs) => gs.filter((g) => g.id !== del.id)); toast("Gallery item deleted"); } }} />
    </AdminPage>
  );
}

function GalleryForm({ initial, categories, onClose }: { initial: GalleryItem; categories: string[]; onClose: () => void }) {
  const { set, toast } = useStore();
  const [g, setG] = useState(initial);
  const isNew = !initial.id;

  return (
    <Modal open onClose={onClose} title={isNew ? "Add Gallery Photo" : "Edit Gallery Photo"}>
      <form className="space-y-4 p-6" onSubmit={(e) => {
        e.preventDefault();
        if (!g.title.trim()) { toast("Title is required", "error"); return; }
        if (isNew) {
          set("gallery", (gs) => [...gs, { ...g, id: `g-${Date.now()}` }]);
          toast("Photo added to gallery");
        } else {
          set("gallery", (gs) => gs.map((x) => (x.id === g.id ? g : x)));
          toast("Gallery photo updated");
        }
        onClose();
      }}>
        <Field label="Title" value={g.title} onChange={(e) => setG({ ...g, title: e.target.value })} />
        <SelectField label="Category" value={g.category} onChange={(e) => setG({ ...g, category: e.target.value })}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </SelectField>
        <ImagePicker label="Photo" value={g.image} onChange={(v) => setG({ ...g, image: v })} />
        <div className="flex justify-end gap-3">
          <button type="button" className={btn.smallOutline} onClick={onClose}>Cancel</button>
          <button className={btn.small}>Save</button>
        </div>
      </form>
    </Modal>
  );
}
