import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { inr } from "@/lib/data";
import { subtotal } from "@/lib/cart";
import { SafeImg, btn } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/cart")({ head: () => meta("Cart", "Your shopping cart."), component: Page });
function Page() {
  const { cart, products, setCartQty } = useStore();
  const price = (id: string) => products.find((p) => p.id === id)?.price ?? 0;
  const sub = subtotal(cart, price);
  if (!cart.length) return <div className="py-32 text-center"><h1 className="text-5xl">Your cart is empty</h1><Link to="/shop" className={`${btn.primary} mt-8`}>Continue Shopping</Link></div>;
  return (<div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-[1fr_340px]"><div><h1 className="text-5xl">Cart</h1>
    {cart.map((l) => { const p = products.find((x) => x.id === l.productId); if (!p) return null; return (
      <div key={l.key} className="mt-6 flex gap-4 border-b border-border pb-6"><SafeImg src={p.images[0]} alt={p.name} className="h-28 w-24 rounded-lg object-cover" />
        <div className="flex-1"><p className="font-display text-xl">{p.name}</p><p className="text-sm text-muted-foreground">{l.size} · {l.variant}</p><p className="mt-1">{inr(p.price)}</p>
          <div className="mt-2 flex items-center gap-3"><button aria-label="Decrease" onClick={() => setCartQty(l.key, l.qty - 1)}><Minus className="h-4 w-4" /></button>{l.qty}<button aria-label="Increase" onClick={() => setCartQty(l.key, l.qty + 1)}><Plus className="h-4 w-4" /></button>
            <button aria-label="Remove" className="ml-auto text-destructive" onClick={() => setCartQty(l.key, 0)}><Trash2 className="h-4 w-4" /></button></div></div></div>); })}
    <Link to="/shop" className={`${btn.outline} mt-6`}>Continue Shopping</Link></div>
    <aside className="h-fit rounded-2xl bg-card p-6 shadow-soft"><p className="flex justify-between">Subtotal <span>{inr(sub)}</span></p><p className="mt-2 flex justify-between text-sm text-muted-foreground">Delivery <span>Confirmed later</span></p>
      <p className="mt-4 flex justify-between border-t border-border pt-4 text-lg font-medium">Estimated total <span>{inr(sub)}</span></p><Link to="/checkout" className={`${btn.primary} mt-6 w-full`}>Checkout</Link></aside></div>);
}
