import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LayoutDashboard, Package, Tags, Layers, ShoppingCart, Users, MessageSquare, Home, Images, Quote, Settings, UserCircle, LogOut, PanelLeftClose, PanelLeftOpen, Menu, X, ExternalLink, Loader2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { Logo } from "@/components/site/Chrome";

export const Route = createFileRoute("/admin/_panel")({
  head: () => ({ meta: [{ title: "Admin | IN ART HUB LLP" }, { name: "robots", content: "noindex" }] }),
  component: PanelLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/admin/products", label: "Products", Icon: Package },
  { to: "/admin/categories", label: "Categories", Icon: Tags },
  { to: "/admin/collections", label: "Collections", Icon: Layers },
  { to: "/admin/orders", label: "Orders", Icon: ShoppingCart },
  { to: "/admin/customers", label: "Customers", Icon: Users },
  { to: "/admin/enquiries", label: "Enquiries", Icon: MessageSquare },
  { to: "/admin/home", label: "Home Content", Icon: Home },
  { to: "/admin/gallery", label: "Gallery", Icon: Images },
  { to: "/admin/testimonials", label: "Testimonials", Icon: Quote },
  { to: "/admin/settings", label: "Settings", Icon: Settings },
  { to: "/admin/account", label: "Account", Icon: UserCircle },
] as const;

function PanelLayout() {
  const { hydrated, adminSession, orders, enquiries, set, toast } = useStore();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { if (hydrated && !adminSession) navigate({ to: "/admin/login" }); }, [hydrated, adminSession, navigate]);
  if (!hydrated || !adminSession) {
    return <div className="flex min-h-screen items-center justify-center bg-muted"><Loader2 className="h-8 w-8 animate-spin text-accent" aria-label="Loading" /></div>;
  }
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const badgeFor = (to: string) => to === "/admin/orders" ? pendingOrders : to === "/admin/enquiries" ? newEnquiries : 0;
  const logout = () => { set("adminSession", false); toast("Logged out"); navigate({ to: "/admin/login" }); };
  const nav = (
    <nav className="flex flex-col gap-1" aria-label="Admin">
      {NAV.map(({ to, label, Icon }) => {
        const badge = badgeFor(to);
        return (
          <Link key={to} to={to} activeOptions={{ exact: to === "/admin" }} onClick={() => setMobileOpen(false)} title={collapsed ? label : undefined}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-primary-foreground/70 transition hover:bg-primary-foreground/10 hover:text-primary-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground">
            <Icon className="h-4.5 w-4.5 shrink-0" />
            {!collapsed && <span className="flex-1 truncate">{label}</span>}
            {!collapsed && badge > 0 && <span className="rounded-full bg-primary-foreground/15 px-2 py-0.5 text-[10px] font-medium">{badge}</span>}
          </Link>
        );
      })}
      <button onClick={logout} className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-primary-foreground/70 transition hover:bg-destructive/80 hover:text-primary-foreground">
        <LogOut className="h-4.5 w-4.5 shrink-0" />{!collapsed && "Logout"}
      </button>
    </nav>
  );
  return (
    <div className="min-h-screen bg-muted/60">
      <aside className={`fixed inset-y-0 left-0 z-40 hidden flex-col overflow-y-auto bg-primary p-4 transition-all duration-300 lg:flex ${collapsed ? "w-20" : "w-64"}`}>
        <div className="mb-8 flex items-center justify-between px-1">{collapsed ? <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent font-display text-accent">IA</span> : <Logo light />}</div>
        {nav}
        <button onClick={() => setCollapsed((c) => !c)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} className="mt-auto flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs text-primary-foreground/60 hover:text-primary-foreground">
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <><PanelLeftClose className="h-4 w-4" /> Collapse</>}
        </button>
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-primary/60" onClick={() => setMobileOpen(false)} />
          <aside className="animate-page relative h-full w-72 overflow-y-auto bg-primary p-4">
            <div className="mb-6 flex items-center justify-between"><Logo light /><button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="text-primary-foreground"><X className="h-5 w-5" /></button></div>
            {nav}
          </aside>
        </div>
      )}
      <div className={`transition-all duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md md:px-8">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu className="h-5 w-5" /></button>
          <p className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">Demo admin · changes are saved in this browser</p>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">View website <ExternalLink className="h-3.5 w-3.5" /></Link>
        </header>
        <main className="mx-auto max-w-7xl p-4 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
