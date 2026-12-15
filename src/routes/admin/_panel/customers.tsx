import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { inr } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, Table, td, Empty, Panel } from "@/components/admin/kit";

export const Route = createFileRoute("/admin/_panel/customers")({ component: Page });

function Page() {
  const { orders, subscribers } = useStore();
  const [q, setQ] = useState("");

  const customers = useMemo(() => {
    const map = new Map<string, { name: string; email: string; phone: string; city: string; orders: number; spent: number }>();
    for (const o of orders) {
      const key = o.customer.email.toLowerCase();
      const prev = map.get(key);
      if (prev) {
        prev.orders += 1;
        prev.spent += o.total;
      } else {
        map.set(key, { name: o.customer.name, email: o.customer.email, phone: o.customer.phone, city: `${o.customer.city}, ${o.customer.state}`, orders: 1, spent: o.total });
      }
    }
    return [...map.values()].filter((c) => !q || `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q.toLowerCase()));
  }, [orders, q]);

  return (
    <AdminPage title="Customers" subtitle={`${customers.length} customers · ${subscribers.length} newsletter subscribers`}>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search customers…" />
      </Toolbar>
      {customers.length === 0 ? <Empty text="No customers found." /> : (
        <Table head={["Customer", "Contact", "Location", "Orders", "Total Spent"]}>
          {customers.map((c) => (
            <tr key={c.email} className="hover:bg-muted/30">
              <td className={`${td} font-medium`}>{c.name}</td>
              <td className={td}>
                <p>{c.email}</p>
                <p className="text-xs text-muted-foreground">{c.phone}</p>
              </td>
              <td className={td}>{c.city}</td>
              <td className={td}>{c.orders}</td>
              <td className={`${td} font-medium`}>{inr(c.spent)}</td>
            </tr>
          ))}
        </Table>
      )}
      {subscribers.length > 0 && (
        <Panel className="mt-8 p-5">
          <h2 className="text-xl font-medium">Newsletter Subscribers ({subscribers.length})</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {subscribers.map((email) => (
              <span key={email} className="rounded-full bg-muted px-3 py-1 text-xs text-foreground">{email}</span>
            ))}
          </div>
        </Panel>
      )}
    </AdminPage>
  );
}
