import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { PageHero, SafeImg, Modal } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/gallery")({ head: () => meta("Gallery", "Inspiration gallery of wall décor."), component: Page });
function Page() {
  const { gallery, galleryCategories } = useStore();
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = gallery.filter((g) => cat === "All" || g.category === cat);
  const cur = gallery.find((g) => g.id === open);
  return (<><PageHero eyebrow="Gallery" title="Inspiration Gallery" image="img:room3" />
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
      <div className="mb-8 flex flex-wrap gap-2">{["All", ...galleryCategories].map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-sm ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c}</button>)}</div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{list.map((g) => <button key={g.id} onClick={() => setOpen(g.id)} className="group overflow-hidden rounded-2xl"><SafeImg src={g.image} alt={g.title} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" /></button>)}</div>
    </div>
    <Modal open={!!cur} onClose={() => setOpen(null)} wide {...(cur ? { title: cur.title } : {})}>{cur && <SafeImg src={cur.image} alt={cur.title} className="w-full" />}</Modal></>);
}
