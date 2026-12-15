import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Enquiry, EnquiryStatus } from "@/lib/data";
import { AdminPage, Toolbar, SearchBox, FilterSelect, Table, td, Empty, Pill } from "@/components/admin/kit";
import { Modal, Confirm } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/enquiries")({ component: Page });

const STATUSES: EnquiryStatus[] = ["New", "In Progress", "Resolved"];

function Page() {
  const { enquiries, set, toast } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState<Enquiry | null>(null);
  const [del, setDel] = useState<Enquiry | null>(null);

  const list = enquiries.filter((e) =>
    (status === "All" || e.status === status) &&
    (!q || `${e.name} ${e.email} ${e.subject} ${e.message}`.toLowerCase().includes(q.toLowerCase())));

  const updateStatus = (id: string, next: EnquiryStatus) => {
    set("enquiries", (es) => es.map((e) => (e.id === id ? { ...e, status: next } : e)));
    if (view?.id === id) setView({ ...view, status: next });
    toast(`Enquiry marked ${next}`);
  };

  return (
    <AdminPage title="Enquiries" subtitle={`${enquiries.length} enquiries`}>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search enquiries…" />
        <FilterSelect label="Status" value={status} onChange={setStatus} options={["All", ...STATUSES]} />
      </Toolbar>
      {list.length === 0 ? <Empty text="No enquiries found." /> : (
        <Table head={["From", "Type", "Subject", "Status", "Actions"]}>
          {list.map((e) => (
            <tr key={e.id} className="hover:bg-muted/30">
              <td className={td}>
                <p className="font-medium">{e.name}</p>
                <p className="text-xs text-muted-foreground">{e.email}</p>
              </td>
              <td className={td}><Pill>{e.type}</Pill></td>
              <td className={td}>
                <p className="font-medium">{e.subject}</p>
                <p className="line-clamp-1 text-xs text-muted-foreground">{e.message}</p>
              </td>
              <td className={td}>
                <select aria-label={`Status for ${e.id}`} value={e.status} onChange={(ev) => updateStatus(e.id, ev.target.value as EnquiryStatus)}
                  className="rounded-full border border-input bg-card px-3 py-1 text-xs outline-hidden focus:border-accent">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
              <td className={td}>
                <div className="flex gap-1">
                  <button aria-label="View enquiry" onClick={() => setView(e)} className="rounded-full p-2 hover:bg-muted"><Eye className="h-4 w-4" /></button>
                  <button aria-label="Delete enquiry" onClick={() => setDel(e)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <Modal open={!!view} onClose={() => setView(null)} title={view?.subject}>
        {view && (
          <div className="space-y-4 p-6 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <p className="font-medium">{view.name} · {view.phone}</p>
                <p className="text-muted-foreground">{view.email}</p>
              </div>
              <Pill>{view.status}</Pill>
            </div>
            <p className="leading-relaxed text-foreground">{view.message}</p>
            {(view.productType || view.design || view.size) && (
              <div className="rounded-xl bg-muted/50 p-4 space-y-1 text-xs">
                {view.productType && <p><span className="text-muted-foreground">Product type:</span> {view.productType}</p>}
                {view.design && <p><span className="text-muted-foreground">Design:</span> {view.design}</p>}
                {view.size && <p><span className="text-muted-foreground">Size:</span> {view.size}</p>}
              </div>
            )}
          </div>
        )}
      </Modal>
      <Confirm open={!!del} text={`Delete enquiry from “${del?.name}”?`} onClose={() => setDel(null)}
        onConfirm={() => { if (del) { set("enquiries", (es) => es.filter((e) => e.id !== del.id)); toast("Enquiry deleted"); } }} />
    </AdminPage>
  );
}
