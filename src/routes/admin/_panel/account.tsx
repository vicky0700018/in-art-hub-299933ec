import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { AdminPage, Panel } from "@/components/admin/kit";
import { Field, btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/_panel/account")({ component: Page });

function Page() {
  const { adminPassword, set, toast, resetDemo } = useStore();
  const navigate = useNavigate();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");

  const changePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (current !== adminPassword) { toast("Current password is incorrect", "error"); return; }
    if (next.length < 4) { toast("New password must be at least 4 characters", "error"); return; }
    if (next !== confirm) { toast("Passwords do not match", "error"); return; }
    set("adminPassword", next);
    setCurrent(""); setNext(""); setConfirm("");
    toast("Admin password updated for this browser");
  };

  return (
    <AdminPage title="Account" subtitle="Manage your demo admin password and browser session">
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel className="p-6">
          <h2 className="text-2xl font-medium">Change Demo Password</h2>
          <p className="mt-1 text-sm text-muted-foreground">Stored locally in this browser only.</p>
          <form onSubmit={changePassword} className="mt-5 space-y-4">
            <Field label="Current Password" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} />
            <Field label="New Password" type="password" value={next} onChange={(e) => setNext(e.target.value)} />
            <Field label="Confirm New Password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            <button className={btn.primary}>Update Password</button>
          </form>
        </Panel>
        <Panel className="flex flex-col justify-between p-6">
          <div>
            <h2 className="text-2xl font-medium">Demo Session &amp; Data</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              All changes made in this admin panel are saved in your browser&apos;s local storage. You can reset all demo products, orders, and settings back to their defaults or log out.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className={btn.outline} onClick={resetDemo}>Reset Demo Data</button>
            <button type="button" className={btn.primary} onClick={() => { set("adminSession", false); toast("Logged out"); navigate({ to: "/admin/login" }); }}>Logout</button>
          </div>
        </Panel>
      </div>
    </AdminPage>
  );
}
