import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { PageHero, SafeImg, btn } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/collections")({ head: () => meta("Collections", "Curated wall art collections."), component: Page });
function Page() {
  const { collections, products } = useStore();
  return (<><PageHero eyebrow="Collections" title="Curated Collections" image="img:room2" />
    <div className="mx-auto max-w-7xl space-y-20 px-5 py-16 md:px-8">{collections.map((c) => (
      <section key={c.id} id={c.id} className="grid items-center gap-8 md:grid-cols-2">
        <SafeImg src={c.banner} alt={c.name} className="aspect-[16/10] w-full rounded-2xl object-cover" />
        <div><h2 className="text-4xl">{c.name}</h2><p className="mt-3 text-muted-foreground">{c.description}</p>
          <div className="mt-5 flex gap-3">{c.productIds.slice(0, 4).map((id) => { const p = products.find((x) => x.id === id); return p ? <Link key={id} to="/product/$id" params={{ id }}><SafeImg src={p.images[0]} alt={p.name} className="h-20 w-16 rounded-lg object-cover" /></Link> : null; })}</div>
          <Link to="/shop" className={`${btn.primary} mt-6`}>Explore Collection</Link></div>
      </section>))}</div></>);
}
