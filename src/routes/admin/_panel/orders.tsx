import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { inr, type Order, type OrderStatus } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, FilterSelect, Table, td, Empty, Pill } from "@/components/admin/kit";
import { Modal, Confirm, SafeImg } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/orders")({ component: Page });

const STATUSES: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

function Page() {
  const { orders, set, toast } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState<Order | null>(null);
  const [del, setDel] = useState<Order | null>(null);

  const list = orders.filter((o) =>
    (status === "All" || o.status === status) &&
    (!q || `${o.id} ${o.customer.name} ${o.customer.email} ${o.customer.city}`.toLowerCase().includes(q.toLowerCase())));

  const updateStatus = (id: string, next: OrderStatus) => {
    set("orders", (os) => os.map((o) => (o.id === id ? { ...o, status: next } : o)));
    if (view?.id === id) setView({ ...view, status: next });
    toast(`Order ${id} marked ${next}`);
  };

  return (
    <AdminPage title="Orders" subtitle={`${orders.length} demo orders`}>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search order ID or customer…" />
        <FilterSelect label="Status" value={status} onChange={setStatus} options={["All", ...STATUSES]} />
      </Toolbar>
      {list.length === 0 ? <Empty text="No orders match your filters." /> : (
        <Table head={["Order", "Customer", "Items", "Total", "Status", "Actions"]}>
          {list.map((o) => (
            <tr key={o.id} className="hover:bg-muted/30">
              <td className={td}>
                <p className="font-medium text-primary">{o.id}</p>
                <p className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleDateString("en-IN")}</p>
              </td>
              <td className={td}>
                <p className="font-medium">{o.customer.name}</p>
                <p className="text-xs text-muted-foreground">{o.customer.city}, {o.customer.state}</p>
              </td>
              <td className={td}>{o.items.reduce((s, i) => s + i.qty, 0)}</td>
              <td className={`${td} font-medium`}>{inr(o.total)}</td>
              <td className={td}>
                <select aria-label={`Status for ${o.id}`} value={o.status} onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                  className="rounded-full border border-input bg-card px-3 py-1 text-xs outline-hidden focus:border-accent">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
              <td className={td}>
                <div className="flex gap-1">
                  <button aria-label="View order" onClick={() => setView(o)} className="rounded-full p-2 hover:bg-muted"><Eye className="h-4 w-4" /></button>
                  <button aria-label="Delete order" onClick={() => setDel(o)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <Modal open={!!view} onClose={() => setView(null)} wide title={view ? `Order ${view.id}` : undefined}>
        {view && (
          <div className="space-y-6 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Placed on {new Date(view.createdAt).toLocaleDateString("en-IN")}</p>
                <p className="mt-1 font-medium">{view.customer.name} · {view.customer.phone}</p>
                <p className="text-sm text-muted-foreground">{view.customer.email}</p>
                <p className="mt-1 text-sm text-muted-foreground">{view.customer.address}, {view.customer.city}, {view.customer.state} {view.customer.pin}</p>
              </div>
              <Pill>{view.status}</Pill>
            </div>
            <div className="space-y-3">
              {view.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 rounded-xl border border-border p-3">
                  <SafeImg src={item.image} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.size} · {item.variant} · Qty {item.qty}</p>
                  </div>
                  <p className="font-medium">{inr(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4 text-lg font-medium">
              <span>Total</span>
              <span>{inr(view.total)}</span>
            </div>
          </div>
        )}
      </Modal>
      <Confirm open={!!del} text={`Delete demo order ${del?.id}?`} onClose={() => setDel(null)}
        onConfirm={() => { if (del) { set("orders", (os) => os.filter((o) => o.id !== del.id)); toast("Order deleted"); } }} />
    </AdminPage>
  );
}
