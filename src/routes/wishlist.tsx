import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/site/ProductCard";
import { btn } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/wishlist")({ head: () => meta("Wishlist", "Your saved products."), component: Page });
function Page() {
  const { wishlist, products } = useStore();
  const list = products.filter((p) => wishlist.includes(p.id));
  return (<div className="mx-auto max-w-7xl px-5 py-16 md:px-8"><h1 className="text-5xl">Wishlist</h1>
    {list.length === 0 ? <div className="py-20 text-center"><p className="text-muted-foreground">Your wishlist is empty.</p><Link to="/shop" className={`${btn.primary} mt-6`}>Continue Shopping</Link></div>
      : <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}</div>);
}
