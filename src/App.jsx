import React, { useState, useMemo } from 'react';
import { Navbar } from './components/store/Navbar';
import { Hero, Marquee } from './components/store/Hero';
import { ProductGrid } from './components/store/ProductGrid';
import { Perks, Footer } from './components/store/Footer';
import { BagDrawer } from './components/store/BagDrawer';
import { CartProvider } from './lib/cart';
import { PRODUCTS } from './lib/products';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <CartProvider>
      <div className="min-h-screen bg-background font-sans text-foreground">
        <Navbar
          query={searchQuery}
          onQuery={setSearchQuery}
          category={selectedCategory}
          onCategory={setSelectedCategory}
        />
        <main>
          <Hero />
          <Marquee />
          <ProductGrid
            products={filteredProducts}
            onShowAll={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          />
          <Perks />
        </main>
        <Footer />
        <BagDrawer />
      </div>
    </CartProvider>
  );
}