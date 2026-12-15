import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { useStore, uid } from "@/lib/store";
import { PageHero, Field, TextArea, btn, validEmail, validPhone } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/contact")({ head: () => meta("Contact Us", "Contact IN ART HUB LLP."), component: Page });
function Page() {
  const { settings, set, toast } = useStore();
  const empty = { name: "", phone: "", email: "", subject: "", message: "" };
  const [f, setF] = useState(empty);
  return (<><PageHero eyebrow="Contact" title="Get in Touch" image="img:decor" />
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-2">
      <form className="grid gap-4 rounded-2xl bg-card p-8 shadow-soft" onSubmit={(e) => { e.preventDefault();
        if (!f.name || !validPhone(f.phone) || !validEmail(f.email) || !f.message) { toast("Please fill all fields correctly", "error"); return; }
        set("enquiries", (p) => [{ id: uid("ENQ"), type: "Contact", createdAt: new Date().toISOString(), status: "New", ...f }, ...p]); setF(empty); toast("Enquiry sent (demo)"); }}>
        {(["name", "phone", "email", "subject"] as const).map((k) => <Field key={k} label={k[0]!.toUpperCase() + k.slice(1)} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />)}
        <TextArea label="Message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button className={btn.primary}>Send Enquiry</button>
      </form>
      <div className="space-y-4"><p><b>Address:</b> {settings.address || "To be updated"}</p><p><b>Phone:</b> {settings.phone || "To be updated"}</p><p><b>Email:</b> {settings.email || "To be updated"}</p>
        <div className="flex aspect-video items-center justify-center rounded-2xl bg-muted text-muted-foreground"><MapPin className="mr-2 h-5 w-5" /> Map will appear once a verified address is added</div></div>
    </div></>);
}
