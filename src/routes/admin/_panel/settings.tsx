import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { AdminPage, Panel, Toggle, ImagePicker } from "@/components/admin/kit";
import { Field, TextArea, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/settings")({ component: Page });

function Page() {
  const { settings, set, toast } = useStore();
  const [form, setForm] = useState(settings);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    set("settings", form);
    toast("Store settings saved");
  };

  return (
    <AdminPage title="Settings" subtitle="Brand identity, contact details, and social links">
      <form onSubmit={save} className="space-y-6">
        <Panel className="space-y-4 p-6">
          <h2 className="text-2xl font-medium">Brand &amp; Footer</h2>
          <Field label="Business Name" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
          <ImagePicker label="Custom Logo (optional)" value={form.logo} onChange={(v) => setForm({ ...form, logo: v })} />
          <TextArea label="Footer Description" value={form.footerText} onChange={(e) => setForm({ ...form, footerText: e.target.value })} />
          <Toggle label="Show floating WhatsApp / Instagram / Call buttons" checked={form.showFloating} onChange={(v) => setForm({ ...form, showFloating: v })} />
        </Panel>
        <Panel className="space-y-4 p-6">
          <h2 className="text-2xl font-medium">Contact &amp; Social Links</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <Field label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Field label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <Field label="WhatsApp Number / URL" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
            <Field label="Instagram URL" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} />
            <Field label="Facebook URL" value={form.facebook} onChange={(e) => setForm({ ...form, facebook: e.target.value })} />
            <Field label="YouTube URL" value={form.youtube} onChange={(e) => setForm({ ...form, youtube: e.target.value })} />
            <Field label="Pinterest URL" value={form.pinterest} onChange={(e) => setForm({ ...form, pinterest: e.target.value })} />
          </div>
        </Panel>
        <div className="flex justify-end">
          <button className={btn.primary}>Save Settings</button>
        </div>
      </form>
    </AdminPage>
  );
}
