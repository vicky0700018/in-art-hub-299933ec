import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Wand2, Lock, ArrowLeft } from "lucide-react";
import { useStore } from "@/lib/store";
import { DEMO_ADMIN } from "@/lib/data";
import { Field, SafeImg, btn } from "@/components/site/ui";
import { Logo } from "@/components/site/Chrome";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | IN ART HUB LLP" }, { name: "robots", content: "noindex" }] }),
  component: Page,
});

function Page() {
  const { adminPassword, adminSession, hydrated, set, toast } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { if (hydrated && adminSession) navigate({ to: "/admin" }); }, [hydrated, adminSession, navigate]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() !== DEMO_ADMIN.email || password !== adminPassword) { setError("Incorrect email or password"); toast("Login failed", "error"); return; }
    set("adminSession", true); toast("Welcome back, Admin"); navigate({ to: "/admin" });
  };
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <SafeImg src="img:hero" alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0" />
        <div className="absolute bottom-12 left-12 max-w-md"><Logo light /><p className="mt-6 font-display text-4xl text-primary-foreground">Manage your art, collections and orders in one place.</p></div>
      </div>
      <div className="flex items-center justify-center bg-background p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent"><ArrowLeft className="h-4 w-4" /> Back to website</Link>
          <p className="eyebrow">Admin panel</p>
          <h1 className="mt-2 text-5xl font-medium text-primary">Sign in</h1>
          <div className="mt-6 rounded-2xl border border-dashed border-accent/60 bg-accent/5 p-4 text-sm">
            <p className="font-medium text-primary">Demo credentials</p>
            <p className="mt-1 text-muted-foreground">Email: <span className="text-foreground">{DEMO_ADMIN.email}</span></p>
            <p className="text-muted-foreground">Password: <span className="text-foreground">{DEMO_ADMIN.password}</span></p>
            {adminPassword !== DEMO_ADMIN.password && <p className="mt-1 text-xs text-muted-foreground">The password was changed in Admin Profile; use the new one.</p>}
            <button type="button" onClick={() => { setEmail(DEMO_ADMIN.email); setPassword(adminPassword); setError(""); }} className={`${btn.smallOutline} mt-3`}><Wand2 className="h-3.5 w-3.5" /> Auto Fill Credentials</button>
          </div>
          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
            <div className="relative">
              <Field label="Password" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute bottom-3 right-3 text-muted-foreground hover:text-accent">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button type="submit" className={`${btn.primary} w-full`}><Lock className="h-4 w-4" /> Login</button>
          </form>
          <p className="mt-6 text-xs text-muted-foreground">These are demonstration credentials only, not production security.</p>
        </div>
      </div>
    </div>
  );
}
