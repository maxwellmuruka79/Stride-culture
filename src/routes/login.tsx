import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/store/Logo";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Admin sign in — Stride Culture" },
      { name: "description", content: "Private sign in for the Stride Culture store owner." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin sign in — Stride Culture" },
      { property: "og:description", content: "Private sign in for the Stride Culture store owner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMsg("Wrong email or password.");
    navigate({ to: "/admin", replace: true });
  };

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 font-sans text-foreground">
      <form onSubmit={submit} className="w-full max-w-sm space-y-5 rounded-xl border border-border bg-card p-8">
        <Logo />
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Admin <span className="font-serif italic">sign in.</span></h1>
          <p className="mt-1 text-xs text-muted-foreground">Private area for managing the store.</p>
        </div>
        <label className="block text-xs font-semibold">Email
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal" />
        </label>
        <label className="block text-xs font-semibold">Password
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal" />
        </label>
        {msg && <p className="text-xs text-terracotta">{msg}</p>}
        <button disabled={busy} className="w-full rounded-md bg-primary py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
          {busy ? "Please wait…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
