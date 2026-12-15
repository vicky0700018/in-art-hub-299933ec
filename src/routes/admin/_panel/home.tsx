import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { AdminPage, Panel, Toggle, ImagePicker } from "@/components/admin/kit";
import { Field, TextArea, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/home")({ component: Page });

const SECTION_LABELS: Record<string, string> = {
  categories: "Featured Categories",
  bestsellers: "Bestsellers",
  about: "About Story",
  collections: "Curated Collections",
  why: "Why Choose Us",
  gallery: "Inspiration Gallery",
  customization: "Custom Art Banner",
  testimonials: "Client Testimonials",
  newsletter: "Newsletter Signup",
};

function Page() {
  const { home, set, toast } = useStore();
  const [form, setForm] = useState(home);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    set("home", form);
    toast("Homepage content updated");
  };

  return (
    <AdminPage title="Home Content" subtitle="Customize hero banner, announcement bar, and visible homepage sections">
      <form onSubmit={save} className="space-y-6">
        <Panel className="space-y-4 p-6">
          <h2 className="text-2xl font-medium">Announcement Bar</h2>
          <Toggle label="Show promo banner above header" checked={form.promoVisible} onChange={(v) => setForm({ ...form, promoVisible: v })} />
          <Field label="Promo text" value={form.promoText} onChange={(e) => setForm({ ...form, promoText: e.target.value })} />
        </Panel>
        <Panel className="space-y-4 p-6">
          <h2 className="text-2xl font-medium">Hero Section</h2>
          <Field label="Hero heading" value={form.heroHeading} onChange={(e) => setForm({ ...form, heroHeading: e.target.value })} />
          <TextArea label="Hero subtitle" value={form.heroText} onChange={(e) => setForm({ ...form, heroText: e.target.value })} />
          <ImagePicker label="Hero background image" value={form.heroImage} onChange={(v) => setForm({ ...form, heroImage: v })} />
        </Panel>
        <Panel className="space-y-4 p-6">
          <h2 className="text-2xl font-medium">Homepage Sections</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(SECTION_LABELS).map(([key, label]) => (
              <Toggle key={key} label={label} checked={!!form.sections[key]}
                onChange={(v) => setForm({ ...form, sections: { ...form.sections, [key]: v } })} />
            ))}
          </div>
        </Panel>
        <div className="flex justify-end">
          <button className={btn.primary}>Save Changes</button>
        </div>
      </form>
    </AdminPage>
  );
}
