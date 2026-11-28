import runner from "@/assets/runner.jpg";
import handbag from "@/assets/handbag.jpg";
import sunglasses from "@/assets/sunglasses.jpg";
import tee from "@/assets/tee.jpg";
import necklace from "@/assets/necklace.jpg";
import belt from "@/assets/belt.jpg";
import scarf from "@/assets/scarf.jpg";
import lipgloss from "@/assets/lipgloss.jpg";

export type Category =
  | "Shoes" | "Clothes" | "Jewelry" | "Handbags" | "Sunglasses" | "Belts" | "Hair & Scarves" | "Beauty & Care";

export const CATEGORIES: Category[] = [
  "Shoes", "Clothes", "Jewelry", "Handbags", "Sunglasses", "Belts", "Hair & Scarves", "Beauty & Care",
];

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image: string;
  tag?: string;
  colors: string[];
};

export const PRODUCTS: Product[] = [
  { id: "runner", name: "The Everyday Runner", price: 6500, description: "Made for your next move.", category: "Shoes", image: runner, tag: "Bestseller", colors: ["#c0573a", "#e6dccb", "#2f2f2a"] },
  { id: "city-mini", name: "The City Mini", price: 4800, description: "Small bag. Main character energy.", category: "Handbags", image: handbag, tag: "Just dropped", colors: ["#3b2a22", "#a88466"] },
  { id: "frames", name: "Off-Duty Frames", price: 1800, description: "Your daily dose of incognito.", category: "Sunglasses", image: sunglasses, colors: ["#1f1f1c", "#7a4a33"] },
  { id: "tee", name: "The Essential Tee", price: 1500, description: "Anything but basic.", category: "Clothes", image: tee, colors: ["#efe7d6", "#2f2f2a", "#9a9a92"] },
  { id: "layers", name: "Golden Hour Layers", price: 2200, description: "Stacked, never overdone.", category: "Jewelry", image: necklace, tag: "New", colors: ["#c9a24a"] },
  { id: "belt", name: "The Cinch Belt", price: 1900, description: "Pulls every look together.", category: "Belts", image: belt, colors: ["#a86b3c", "#2f2f2a"] },
  { id: "scarf", name: "Silk Story Scarf", price: 1600, description: "Hair, neck or bag. Your call.", category: "Hair & Scarves", image: scarf, colors: ["#c0573a", "#6f7a52"] },
  { id: "gloss", name: "Glass Skin Gloss", price: 900, description: "That just-bitten shine.", category: "Beauty & Care", image: lipgloss, colors: ["#d9a59a", "#b56a5c"] },
];

export const formatKES = (n: number) => `KES ${n.toLocaleString("en-KE")}`;

export const HERO_MOODS = [
  { name: "Terracotta", swatch: "#c0573a", from: "#f3dccb", to: "#e9c3ab", product: PRODUCTS[0]! },
  { name: "Olive", swatch: "#6f7a52", from: "#e6e7d4", to: "#cfd3b0", product: PRODUCTS[1]! },
  { name: "Slate", swatch: "#5f6b80", from: "#dfe3ea", to: "#c4ccd8", product: PRODUCTS[2]! },
  { name: "Sand", swatch: "#c9b085", from: "#f1e9d8", to: "#e3d3b3", product: PRODUCTS[3]! },
];
