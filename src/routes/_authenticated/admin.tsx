import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, LogOut, ImageUp, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { adminProductsQuery, BUCKET, type CatalogItem } from "@/lib/catalog";
import { compressImage } from "@/lib/compress-image";
import { CATEGORIES, formatKES } from "@/lib/products";
import { Logo } from "@/components/store/Logo";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Inventory — Stride Culture" },
      { name: "description", content: "Manage the Stride Culture inventory." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Inventory — Stride Culture" },
      { property: "og:description", content: "Manage the Stride Culture inventory." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

type Item = Awaited<ReturnType<NonNullable<typeof adminProductsQuery.queryFn>>>[number];
type Draft = { id?: string; name: string; category: string; price: string; description: string; image_url: string | null; preview: string; file?: File };

const empty: Draft = { name: "", category: CATEGORIES[0]!, price: "", description: "", image_url: null, preview: "" };

function useIsAdmin() {
  return useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return false;
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin").maybeSingle();
      return !!data;
    },
  });
}

function AdminPage() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const admin = useIsAdmin();
  const products = useQuery({ ...adminProductsQuery, enabled: admin.data === true });
  const [draft, setDraft] = useState<Draft | null>(null);
  const [toDelete, setToDelete] = useState<Item | null>(null);

  const refresh = () => Promise.all([qc.invalidateQueries({ queryKey: ["admin-products"] }), qc.invalidateQueries({ queryKey: ["store-products"] })]);

  const toggle = useMutation({
    mutationFn: async ({ id, is_visible }: { id: string; is_visible: boolean }) => {
      const { error } = await supabase.from("products").update({ is_visible }).eq("id", id);
      if (error) throw error;
    },
    onMutate: async ({ id, is_visible }) => {
      qc.setQueryData<CatalogItem[]>(
        adminProductsQuery.queryKey,
        (old: CatalogItem[] | undefined) => old?.map((p) => (p.id === id ? { ...p, is_visible } : p)),
      );
    },
    onError: () => toast.error("Couldn't change visibility"),
    onSettled: refresh,
  });

  const save = useMutation({
    mutationFn: async (d: Draft) => {
      let image_url = d.image_url;
      if (d.file) {
        const file = await compressImage(d.file);
        const ext = file.name.split(".").pop() ?? "jpg";
        const path = `products/${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
        if (error) throw new Error("Photo upload failed");
        image_url = path;
      }
      const row = { name: d.name.trim(), category: d.category, price: Math.round(Number(d.price)), description: d.description.trim(), image_url };
      const { error } = d.id ? await supabase.from("products").update(row).eq("id", d.id) : await supabase.from("products").insert(row);
      if (error) throw new Error("Couldn't save the product");
    },
    onSuccess: () => { toast.success("Saved"); setDraft(null); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong"),
    onSettled: refresh,
  });

  const remove = useMutation({
    mutationFn: async (p: Item) => {
      const { error } = await supabase.from("products").delete().eq("id", p.id);
      if (error) throw error;
      if (p.image_url) await supabase.storage.from(BUCKET).remove([p.image_url]);
    },
    onSuccess: () => toast.success("Product deleted"),
    onError: () => toast.error("Couldn't delete"),
    onSettled: () => { setToDelete(null); return refresh(); },
  });

  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  if (admin.isPending) return <Shell onSignOut={signOut}><p className="text-sm text-muted-foreground">Loading…</p></Shell>;
  if (!admin.data) return (
    <Shell onSignOut={signOut}>
      <p className="text-sm">This account doesn't have owner access.</p>
    </Shell>
  );

  const list = products.data ?? [];
  const visible = list.filter((p) => p.is_visible).length;

  return (
    <Shell onSignOut={signOut}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-muted-foreground">INVENTORY</p>
          <h1 className="mt-2 text-4xl font-medium tracking-tight">Your <span className="font-serif italic">stock room.</span></h1>
        </div>
        <button onClick={() => setDraft(empty)} className="flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
          <Plus className="h-4 w-4" /> Add New Product
        </button>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3">
        {[["Total Products", list.length], ["Visible on Store", visible], ["Hidden / Out of Stock", list.length - visible]].map(([label, n]) => (
          <div key={label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-[0.62rem] font-semibold tracking-[0.15em] text-muted-foreground uppercase">{label}</p>
            <p className="mt-2 text-3xl font-medium tracking-tight">{n}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
        {products.isPending && <p className="p-6 text-sm text-muted-foreground">Loading products…</p>}
        {!products.isPending && list.length === 0 && <p className="p-6 text-sm text-muted-foreground">No products yet. Add your first one.</p>}
        {list.map((p) => (
          <div key={p.id} data-testid="admin-row" className={`grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 p-4 ${p.is_visible ? "" : "opacity-60"}`}>
            <div className="h-14 w-14 overflow-hidden rounded-md bg-tile">{p.image && <img src={p.image} alt={p.name} className="h-full w-full object-cover" />}</div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.category} · {formatKES(p.price)}</p>
            </div>
            <div className="flex items-center gap-3 sm:gap-5">
              <label className="flex items-center gap-2 text-xs">
                <Switch checked={p.is_visible} onCheckedChange={(v) => toggle.mutate({ id: p.id, is_visible: v })} aria-label={`Visibility of ${p.name}`} />
                <span className="hidden w-24 items-center gap-1 sm:flex">{p.is_visible ? <><Eye className="h-3.5 w-3.5" /> Visible on Store</> : <><EyeOff className="h-3.5 w-3.5" /> Hidden</>}</span>
              </label>
              <button onClick={() => setDraft({ id: p.id, name: p.name, category: p.category, price: String(p.price), description: p.description, image_url: p.image_url, preview: p.image })} aria-label={`Edit ${p.name}`} className="text-muted-foreground hover:text-foreground"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => setToDelete(p)} aria-label={`Delete ${p.name}`} className="text-muted-foreground hover:text-terracotta"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!draft} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent className="font-sans">
          <DialogHeader><DialogTitle>{draft?.id ? "Edit product" : "Add New Product"}</DialogTitle></DialogHeader>
          {draft && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.id && !draft.file) { toast.error("Please add a photo"); return; }
                save.mutate(draft);
              }}
              className="space-y-4"
            >
              <label className="flex cursor-pointer items-center gap-4 rounded-md border border-dashed border-border p-3">
                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-md bg-tile">
                  {draft.preview ? <img src={draft.preview} alt="" className="h-full w-full object-cover" /> : <ImageUp className="h-5 w-5 text-muted-foreground" />}
                </div>
                <span className="text-xs text-muted-foreground">{draft.preview ? "Change photo" : "Upload product photo"}</span>
                <input type="file" accept="image/*" aria-label="Product photo" className="hidden" onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setDraft({ ...draft, file: f, preview: URL.createObjectURL(f) });
                }} />
              </label>
              <Field label="Name"><input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={inputCls} /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Category">
                  <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className={inputCls}>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Price (KES)"><input required type="number" min={0} step={1} value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} className={inputCls} /></Field>
              </div>
              <Field label="Description"><textarea rows={3} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} className={inputCls} /></Field>
              <button disabled={save.isPending} className="w-full rounded-md bg-primary py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
                {save.isPending ? "Saving…" : "Save product"}
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent className="font-sans">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {toDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>This removes it from the store and the inventory for good.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => toDelete && remove.mutate(toDelete)}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Shell>
  );
}

const inputCls = "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-normal";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-xs font-semibold">{label}{children}</label>;
}

function Shell({ children, onSignOut }: { children: React.ReactNode; onSignOut: () => void }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3"><Logo /><span className="truncate text-sm font-semibold">Stride Culture Admin</span></div>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/" className="text-muted-foreground hover:text-foreground">View Live Store</Link>
            <button onClick={onSignOut} className="flex items-center gap-1.5 font-semibold"><LogOut className="h-3.5 w-3.5" /> Log Out</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-8">{children}</main>
    </div>
  );
}
