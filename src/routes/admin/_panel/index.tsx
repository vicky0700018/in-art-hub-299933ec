import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Tags, ShoppingCart, Users, MessageSquare, IndianRupee } from "lucide-react";
import { useStore } from "@/lib/store";
import { inr } from "@/lib/data";
import { AdminPage, Panel, Pill, fmtDate } from "@/components/admin/kit";
import { btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/")({ component: Dashboard });

function Dashboard() {
  const { products, categories, orders, enquiries, resetDemo } = useStore();
  const live = orders.filter((o) => o.status !== "Cancelled");
  const revenue = live.reduce((s, o) => s + o.total, 0);
  const customers = new Set(orders.map((o) => o.customer.email.toLowerCase())).size;
  const stats = [
    { label: "Total Products", value: products.length, Icon: Package },
    { label: "Total Categories", value: categories.length, Icon: Tags },
    { label: "Total Orders", value: orders.length, Icon: ShoppingCart },
    { label: "Total Customers", value: customers, Icon: Users },
    { label: "Total Enquiries", value: enquiries.length, Icon: MessageSquare },
    { label: "Total Revenue (demo)", value: inr(revenue), Icon: IndianRupee },
  ];
  // Last 6 months of demo order value.
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - 5 + i, 1));
  const bars = months.map((m) => ({
    label: m.toLocaleDateString("en-IN", { month: "short" }),
    value: live.filter((o) => { const d = new Date(o.createdAt); return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear(); }).reduce((s, o) => s + o.total, 0),
  }));
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <AdminPage title="Dashboard" subtitle="Overview of your demo store" action={<button className={btn.smallOutline} onClick={resetDemo}>Reset demo data</button>}>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map(({ label, value, Icon }) => (
          <Panel key={label} className="p-5"><Icon className="h-5 w-5 text-accent" /><p className="mt-4 font-display text-3xl text-primary">{value}</p><p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</p></Panel>
        ))}
      </div>
      <Panel className="mt-6 p-6">
        <div className="flex items-baseline justify-between"><h2 className="text-2xl">Sales Overview</h2><span className="text-xs text-muted-foreground">Demo order value, last 6 months</span></div>
        <div className="mt-6 flex h-56 items-end gap-3 sm:gap-6">
          {bars.map((b) => (
            <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <span className="text-[11px] text-muted-foreground">{b.value ? inr(b.value) : "—"}</span>
              <div className="w-full max-w-14 rounded-t-lg bg-linear-to-t from-accent to-accent/50 transition-all duration-700" style={{ height: `${Math.max(2, (b.value / max) * 100)}%` }} />
              <span className="text-xs">{b.label}</span>
            </div>
          ))}
        </div>
      </Panel>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="flex items-center justify-between"><h2 className="text-2xl">Recent Orders</h2><Link to="/admin/orders" className="text-sm text-accent hover:underline">View all</Link></div>
          <ul className="mt-4 divide-y divide-border">{orders.slice(0, 5).map((o) => (
            <li key={o.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm"><div className="min-w-0"><p className="truncate font-medium">{o.id}</p><p className="truncate text-xs text-muted-foreground">{o.customer.name} · {fmtDate(o.createdAt)}</p></div><div className="text-right"><p>{inr(o.total)}</p><Pill>{o.status}</Pill></div></li>
          ))}{!orders.length && <li className="py-6 text-center text-sm text-muted-foreground">No orders yet</li>}</ul>
        </Panel>
        <Panel className="p-6">
          <div className="flex items-center justify-between"><h2 className="text-2xl">Recent Enquiries</h2><Link to="/admin/enquiries" className="text-sm text-accent hover:underline">View all</Link></div>
          <ul className="mt-4 divide-y divide-border">{enquiries.slice(0, 5).map((e) => (
            <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm"><div className="min-w-0"><p className="truncate font-medium">{e.subject || e.type}</p><p className="truncate text-xs text-muted-foreground">{e.name} · {e.type} · {fmtDate(e.createdAt)}</p></div><Pill>{e.status}</Pill></li>
          ))}{!enquiries.length && <li className="py-6 text-center text-sm text-muted-foreground">No enquiries yet</li>}</ul>
        </Panel>
      </div>
    </AdminPage>
  );
}
