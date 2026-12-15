import { useState, type FormEvent } from "react";
import { Upload, CheckCircle2 } from "lucide-react";
import { useStore, uid, readFileAsDataUrl } from "@/lib/store";
import { Field, SelectField, TextArea, btn, validEmail, validPhone } from "./ui";

export function CustomizationForm({ defaultType = "", compact = false }: { defaultType?: string; compact?: boolean }) {
  const { set, toast, categories } = useStore();
  const empty = { name: "", phone: "", email: "", productType: defaultType, design: "", size: "", message: "" };
  const [f, setF] = useState(empty);
  const [ref, setRef] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const up = (k: keyof typeof empty) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er["name"] = "Please enter your name";
    if (!validPhone(f.phone)) er["phone"] = "Enter a valid phone number";
    if (!validEmail(f.email)) er["email"] = "Enter a valid email";
    if (!f.productType) er["productType"] = "Choose a product type";
    setErrors(er);
    if (Object.keys(er).length) { toast("Please check the highlighted fields", "error"); return; }
    set("enquiries", (prev) => [{ id: uid("ENQ"), type: "Customization", createdAt: new Date().toISOString(), status: "New", name: f.name, phone: f.phone, email: f.email, subject: `Customization: ${f.productType}`, message: f.message, productType: f.productType, design: f.design, size: f.size, ...(ref ? { referenceImage: ref } : {}) }, ...prev]);
    setF(empty); setRef(""); setDone(true);
    toast("Customization enquiry submitted (demo)");
  };

  if (done) return (
    <div className="flex flex-col items-center rounded-2xl bg-card p-10 text-center shadow-soft">
      <CheckCircle2 className="h-12 w-12 text-accent" />
      <h3 className="mt-4 text-3xl">Thank you!</h3>
      <p className="mt-2 text-sm text-muted-foreground">Your demo enquiry has been recorded and is visible in the admin panel.</p>
      <button className={`${btn.outline} mt-6`} onClick={() => setDone(false)}>Submit another</button>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className={`grid gap-4 rounded-2xl bg-card p-6 shadow-soft md:p-8 ${compact ? "" : "md:grid-cols-2"}`}>
      <Field label="Customer Name" value={f.name} onChange={up("name")} error={errors["name"]} />
      <Field label="Phone Number" type="tel" value={f.phone} onChange={up("phone")} error={errors["phone"]} />
      <Field label="Email" type="email" value={f.email} onChange={up("email")} error={errors["email"]} />
      <div>
        <SelectField label="Product Type" value={f.productType} onChange={up("productType")}>
          <option value="">Select a product type</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </SelectField>
        {errors["productType"] && <span className="mt-1 block text-xs text-destructive">{errors["productType"]}</span>}
      </div>
      <Field label="Preferred Design" placeholder="e.g. Floral jali, abstract, family name" value={f.design} onChange={up("design")} />
      <Field label="Size Requirements" placeholder="e.g. 24×36 in" value={f.size} onChange={up("size")} />
      <div className={compact ? "" : "md:col-span-2"}><TextArea label="Description" value={f.message} onChange={up("message")} placeholder="Tell us about your space and idea" /></div>
      <div className={`${compact ? "" : "md:col-span-2"} flex flex-wrap items-center gap-4`}>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-accent px-5 py-2.5 text-sm text-accent transition hover:bg-accent/10">
          <Upload className="h-4 w-4" /> Reference Image
          <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const file = e.target.files?.[0]; if (file) { if (file.size > 1_500_000) { toast("Please choose an image under 1.5 MB", "error"); return; } setRef(await readFileAsDataUrl(file)); } }} />
        </label>
        {ref && <img src={ref} alt="Reference preview" className="h-16 w-16 rounded-lg object-cover" />}
        <button type="submit" className={`${btn.primary} ml-auto`}>Submit Enquiry</button>
      </div>
    </form>
  );
}

export function Newsletter() {
  const { set, subscribers, toast } = useStore();
  const [email, setEmail] = useState("");
  return (
    <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => {
      e.preventDefault();
      if (!validEmail(email)) { toast("Please enter a valid email", "error"); return; }
      if (subscribers.includes(email)) { toast("You're already subscribed"); return; }
      set("subscribers", (s) => [...s, email]); setEmail(""); toast("Subscribed! (demo)");
    }}>
      <input aria-label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="flex-1 rounded-full border border-primary-foreground/25 bg-transparent px-5 py-3 text-sm text-primary-foreground outline-hidden placeholder:text-primary-foreground/50 focus:border-accent" />
      <button className={btn.gold}>Subscribe</button>
    </form>
  );
}
