import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Testimonial } from "@/lib/data";
import { AdminPage, Panel, Empty, Toggle } from "@/components/admin/kit";
import { Modal, Confirm, Field, TextArea, SelectField, Stars, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/testimonials")({ component: Page });

function Page() {
  const { testimonials, set, toast } = useStore();
  const [edit, setEdit] = useState<Testimonial | null>(null);
  const [del, setDel] = useState<Testimonial | null>(null);

  return (
    <AdminPage title="Testimonials" subtitle={`${testimonials.length} client reviews`}
      action={<button className={btn.small} onClick={() => setEdit({ id: "", name: "", city: "", text: "", rating: 5, visible: true })}><Plus className="h-3.5 w-3.5" /> Add Review</button>}>
      {testimonials.length === 0 ? <Empty text="No testimonials yet." /> : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((t) => (
            <Panel key={t.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Stars value={t.rating} />
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${t.visible ? "bg-chart-2/15 text-chart-2" : "bg-muted text-muted-foreground"}`}>
                    {t.visible ? "Visible" : "Hidden"}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">“{t.text}”</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
                <div className="flex gap-1">
                  <button aria-label="Edit testimonial" onClick={() => setEdit(t)} className="rounded-full p-2 hover:bg-muted"><Pencil className="h-4 w-4" /></button>
                  <button aria-label="Delete testimonial" onClick={() => setDel(t)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}
      {edit && <TestimonialForm initial={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} text={`Delete testimonial from “${del?.name}”?`} onClose={() => setDel(null)}
        onConfirm={() => { if (del) { set("testimonials", (ts) => ts.filter((t) => t.id !== del.id)); toast("Testimonial deleted"); } }} />
    </AdminPage>
  );
}

function TestimonialForm({ initial, onClose }: { initial: Testimonial; onClose: () => void }) {
  const { set, toast } = useStore();
  const [t, setT] = useState(initial);
  const isNew = !initial.id;

  return (
    <Modal open onClose={onClose} title={isNew ? "Add Testimonial" : "Edit Testimonial"}>
      <form className="space-y-4 p-6" onSubmit={(e) => {
        e.preventDefault();
        if (!t.name.trim() || !t.text.trim()) { toast("Name and review text are required", "error"); return; }
        if (isNew) {
          set("testimonials", (ts) => [...ts, { ...t, id: `t-${Date.now()}` }]);
          toast("Testimonial added");
        } else {
          set("testimonials", (ts) => ts.map((x) => (x.id === t.id ? t : x)));
          toast("Testimonial updated");
        }
        onClose();
      }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Customer Name" value={t.name} onChange={(e) => setT({ ...t, name: e.target.value })} />
          <Field label="City" value={t.city} onChange={(e) => setT({ ...t, city: e.target.value })} />
        </div>
        <SelectField label="Rating" value={String(t.rating)} onChange={(e) => setT({ ...t, rating: Number(e.target.value) })}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
        </SelectField>
        <TextArea label="Review" value={t.text} onChange={(e) => setT({ ...t, text: e.target.value })} />
        <Toggle label="Show on homepage" checked={t.visible} onChange={(v) => setT({ ...t, visible: v })} />
        <div className="flex justify-end gap-3">
          <button type="button" className={btn.smallOutline} onClick={onClose}>Cancel</button>
          <button className={btn.small}>Save</button>
        </div>
      </form>
    </Modal>
  );
}
