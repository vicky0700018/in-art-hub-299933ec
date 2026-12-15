import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useStore, uid } from "@/lib/store";
import { inr } from "@/lib/data";
import { subtotal } from "@/lib/cart";
import { Field, btn, validEmail, validPhone } from "@/components/site/ui";
import { meta } from "@/lib/seo";
export const Route = createFileRoute("/checkout")({ head: () => meta("Checkout", "Demo checkout."), component: Page });
const FIELDS = [["name", "Customer Name"], ["phone", "Mobile Number"], ["email", "Email"], ["address", "Delivery Address"], ["city", "City"], ["state", "State"], ["pin", "PIN Code"]] as const;
function Page() {
  const { cart, products, set, clearCart, toast } = useStore();
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", city: "", state: "", pin: "" });
  const [done, setDone] = useState("");
  const price = (id: string) => products.find((p) => p.id === id)?.price ?? 0;
  const total = subtotal(cart, price);
  if (done) return <div className="py-32 text-center"><CheckCircle2 className="mx-auto h-14 w-14 text-accent" /><h1 className="mt-4 text-5xl">Demo order placed</h1><p className="mt-3 text-muted-foreground">Order ID: <b>{done}</b>. This is a demo — no real order or payment was processed.</p><Link to="/shop" className={`${btn.primary} mt-8`}>Continue Shopping</Link></div>;
  if (!cart.length) return <div className="py-32 text-center"><h1 className="text-5xl">Your cart is empty</h1><Link to="/shop" className={`${btn.primary} mt-8`}>Shop Now</Link></div>;
  return (<div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-[1fr_340px]">
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault();
      if (Object.values(f).some((v) => !v.trim()) || !validEmail(f.email) || !validPhone(f.phone) || !/^\d{6}$/.test(f.pin)) { toast("Please complete all fields correctly", "error"); return; }
      const id = uid("IAH");
      set("orders", (o) => [{ id, createdAt: new Date().toISOString(), status: "Pending", total, customer: f, items: cart.map((l) => { const p = products.find((x) => x.id === l.productId); return { productId: l.productId, name: p?.name ?? "", price: p?.price ?? 0, qty: l.qty, size: l.size, variant: l.variant, image: p?.images[0] ?? "" }; }) }, ...o]);
      clearCart(); setDone(id); }}>
      <h1 className="text-5xl sm:col-span-2">Checkout</h1>
      {FIELDS.map(([k, label]) => <Field key={k} label={label} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />)}
      <button className={`${btn.primary} sm:col-span-2`}>Place Demo Order</button>
    </form>
    <aside className="h-fit rounded-2xl bg-card p-6 shadow-soft"><h3 className="text-2xl">Order Summary</h3>{cart.map((l) => <p key={l.key} className="mt-2 flex justify-between text-sm"><span>{products.find((p) => p.id === l.productId)?.name} × {l.qty}</span><span>{inr(price(l.productId) * l.qty)}</span></p>)}
      <p className="mt-4 flex justify-between border-t border-border pt-4 font-medium">Total <span>{inr(total)}</span></p></aside></div>);
}
