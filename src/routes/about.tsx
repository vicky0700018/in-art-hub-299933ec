import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { PageHero, SafeImg } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/about")({ head: () => meta("About Us", "About IN ART HUB LLP."), component: Page });
function Page() {
  const { categories } = useStore();
  return (<><PageHero eyebrow="About us" title="Our Story" image="img:workshop" />
    <div className="mx-auto max-w-5xl space-y-16 px-5 py-16 md:px-8">
      <section><h2 className="text-4xl">Company Introduction</h2><p className="mt-4 text-muted-foreground">IN ART HUB LLP manufactures and sells artistic and decorative products: art and photo frames, wooden wall designs and decorative panels, canvas paintings, customised wall art and decorative wooden frames.</p></section>
      <section><h2 className="text-4xl">What We Create</h2><div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">{categories.map((c) => <div key={c.id}><SafeImg src={c.image} alt={c.name} className="aspect-square w-full rounded-xl object-cover" /><p className="mt-2 font-display text-xl">{c.name}</p></div>)}</div></section>
      <section className="rounded-2xl bg-secondary/60 p-8"><h2 className="text-4xl">Company Registration Overview</h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">{[["Name", "IN ART HUB LLP"], ["LLPIN", "ADB-2911"], ["Incorporated", "17 August 2026"], ["Status", "Active"], ["ROC", "Nagpur"], ["Activity", "Manufacture of Other Non-Metallic Mineral Products"]].map(([k, v]) => <div key={k}><dt className="eyebrow">{k}</dt><dd className="mt-1">{v}</dd></div>)}</dl></section>
    </div></>);
}
