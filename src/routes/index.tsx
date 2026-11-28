import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/lib/cart";
import { PRODUCTS, type Category } from "@/lib/products";
import { Navbar } from "@/components/store/Navbar";
import { Hero, Marquee } from "@/components/store/Hero";
import { ProductGrid } from "@/components/store/ProductGrid";
import { Perks, Footer } from "@/components/store/Footer";
import { BagDrawer } from "@/components/store/BagDrawer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stride Culture — Walk bold. Stay iconic." },
      { name: "description", content: "Shoes, clothes, jewelry, bags, sunglasses and beauty in Kenya. Where style meets every step." },
      { property: "og:title", content: "Stride Culture — Walk bold. Stay iconic." },
      { property: "og:description", content: "Where style meets every step. Shop shoes, clothes, jewelry and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) =>
      (category === "All" || p.category === category) &&
      (!q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [query, category]);
  const pick = (c: Category | "All") => {
    setCategory(c);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <CartProvider>
      <div id="top" className="min-h-screen bg-background font-sans text-foreground">
        <Navbar query={query} onQuery={setQuery} category={category} onCategory={pick} />
        <main>
          <Hero />
          <Marquee />
          <ProductGrid products={products} onShowAll={() => { setQuery(""); pick("All"); }} />
          <Perks />
        </main>
        <Footer />
        <BagDrawer />
      </div>
    </CartProvider>
  );
}
