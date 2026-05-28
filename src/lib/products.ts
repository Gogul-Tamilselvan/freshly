import type { Product } from "@/components/product/ProductCard";
import strawberries from "@/assets/product-strawberries.jpg";
import broccoli from "@/assets/product-broccoli.jpg";
import bananas from "@/assets/product-bananas.jpg";
import juice from "@/assets/product-juice.jpg";
import tomatoes from "@/assets/product-tomatoes.jpg";
import avocado from "@/assets/product-avocado.jpg";
import bread from "@/assets/product-bread.jpg";
import milk from "@/assets/product-milk.jpg";
import chocolate from "@/assets/product-chocolate.jpg";
import snacks from "@/assets/promo-snacks.jpg";
import dairy from "@/assets/promo-dairy.jpg";
import smoothie from "@/assets/product-smoothie.png";
import chicken from "@/assets/product-chicken.png";
import mutton from "@/assets/product-mutton.png";
import fish from "@/assets/product-fish.png";
import prawns from "@/assets/product-prawns.png";
import peanuts from "@/assets/product-peanuts.png";

export const products: Product[] = [
  // ── Vegetables ──────────────────────────────────────────────────────────────
  {
    id: "1",
    name: "Farm Fresh Broccoli Premium",
    category: "Vegetables",
    price: 199,
    oldPrice: 299,
    rating: 4.6,
    reviews: 132,
    image: broccoli,
    badge: { label: "Organic", tone: "organic" },
    stock: "in",
  },
  {
    id: "2",
    name: "Vine-Ripened Cherry Tomatoes 400g",
    category: "Vegetables",
    price: 99,
    oldPrice: 149,
    rating: 4.5,
    reviews: 198,
    image: tomatoes,
    stock: "in",
  },

  // ── Fruits ───────────────────────────────────────────────────────────────────
  {
    id: "3",
    name: "Organic Fresh Strawberries 500g",
    category: "Fruits",
    price: 399,
    oldPrice: 599,
    rating: 4.8,
    reviews: 245,
    image: strawberries,
    badge: { label: "Sale", tone: "sale" },
    stock: "in",
  },
  {
    id: "4",
    name: "Cavendish Bananas 1kg Bunch",
    category: "Fruits",
    price: 79,
    rating: 4.9,
    reviews: 512,
    image: bananas,
    badge: { label: "Hot", tone: "hot" },
    stock: "in",
  },

  // ── Beverages ────────────────────────────────────────────────────────────────
  {
    id: "5",
    name: "Cold-Pressed Fresh Orange Juice 1L",
    category: "Beverages",
    price: 149,
    oldPrice: 199,
    rating: 4.7,
    reviews: 87,
    image: juice,
    badge: { label: "New", tone: "new" },
    stock: "low",
  },
  {
    id: "6",
    name: "Mixed Berry Smoothie Pack 6 Bottles",
    category: "Beverages",
    price: 499,
    oldPrice: 599,
    rating: 4.7,
    reviews: 67,
    image: smoothie,
    badge: { label: "New", tone: "new" },
    stock: "in",
  },

  // ── Meat ─────────────────────────────────────────────────────────────────────
  {
    id: "7",
    name: "Fresh Chicken Curry Cut 500g",
    category: "Meat",
    price: 249,
    oldPrice: 299,
    rating: 4.6,
    reviews: 183,
    image: chicken,
    badge: { label: "Hot", tone: "hot" },
    stock: "in",
  },
  {
    id: "8",
    name: "Mutton Boneless Premium 500g",
    category: "Meat",
    price: 549,
    oldPrice: 649,
    rating: 4.7,
    reviews: 94,
    image: mutton,
    badge: { label: "Sale", tone: "sale" },
    stock: "low",
  },

  // ── Fish & Seafood ────────────────────────────────────────────────────────────
  {
    id: "9",
    name: "Fresh Rohu Fish Cleaned 1kg",
    category: "Fish",
    price: 299,
    oldPrice: 349,
    rating: 4.5,
    reviews: 211,
    image: fish,
    badge: { label: "New", tone: "new" },
    stock: "in",
  },
  {
    id: "10",
    name: "Tiger Prawns Medium 500g",
    category: "Fish",
    price: 449,
    oldPrice: 549,
    rating: 4.8,
    reviews: 156,
    image: prawns,
    badge: { label: "Sale", tone: "sale" },
    stock: "low",
  },

  // ── Dairy ─────────────────────────────────────────────────────────────────────
  {
    id: "11",
    name: "Whole Organic Milk Glass Bottle 1L",
    category: "Dairy",
    price: 79,
    oldPrice: 99,
    rating: 4.7,
    reviews: 289,
    image: milk,
    badge: { label: "Organic", tone: "organic" },
    stock: "in",
  },
  {
    id: "12",
    name: "Fresh Paneer Block 200g",
    category: "Dairy",
    price: 89,
    oldPrice: 109,
    rating: 4.6,
    reviews: 174,
    image: dairy,
    badge: { label: "New", tone: "new" },
    stock: "in",
  },

  // ── Snacks ────────────────────────────────────────────────────────────────────
  {
    id: "13",
    name: "Premium Belgian Dark Chocolate Bar",
    category: "Snacks",
    price: 199,
    oldPrice: 249,
    rating: 4.6,
    reviews: 421,
    image: chocolate,
    badge: { label: "Sale", tone: "sale" },
    stock: "in",
  },
  {
    id: "14",
    name: "Roasted Masala Peanuts 250g",
    category: "Snacks",
    price: 69,
    oldPrice: 89,
    rating: 4.5,
    reviews: 308,
    image: peanuts,
    badge: { label: "Hot", tone: "hot" },
    stock: "in",
  },

  // ── Bakery ────────────────────────────────────────────────────────────────────
  {
    id: "15",
    name: "Artisan Sourdough Loaf Fresh Baked",
    category: "Bakery",
    price: 129,
    rating: 4.9,
    reviews: 156,
    image: bread,
    badge: { label: "Hot", tone: "hot" },
    stock: "low",
  },
  {
    id: "16",
    name: "Whole Wheat Multigrain Bread 400g",
    category: "Bakery",
    price: 59,
    oldPrice: 75,
    rating: 4.4,
    reviews: 223,
    image: bread,
    badge: { label: "Organic", tone: "organic" },
    stock: "in",
  },

  // ── Pet Foods ─────────────────────────────────────────────────────────────────
  {
    id: "17",
    name: "Royal Canin Adult Dog Food 3kg",
    category: "Pet",
    price: 1299,
    oldPrice: 1499,
    rating: 4.8,
    reviews: 142,
    image: chocolate,
    badge: { label: "Sale", tone: "sale" },
    stock: "in",
  },
  {
    id: "18",
    name: "Whiskas Cat Food Tuna Flavour 1.2kg",
    category: "Pet",
    price: 649,
    oldPrice: 749,
    rating: 4.7,
    reviews: 98,
    image: snacks,
    badge: { label: "New", tone: "new" },
    stock: "in",
  },

  // ── Household ─────────────────────────────────────────────────────────────────
  {
    id: "19",
    name: "Vim Dishwash Liquid Lemon 750ml",
    category: "Household",
    price: 99,
    oldPrice: 120,
    rating: 4.5,
    reviews: 387,
    image: juice,
    badge: { label: "Sale", tone: "sale" },
    stock: "in",
  },
  {
    id: "20",
    name: "Surf Excel Matic Liquid Detergent 1L",
    category: "Household",
    price: 299,
    oldPrice: 349,
    rating: 4.6,
    reviews: 261,
    image: milk,
    badge: { label: "Hot", tone: "hot" },
    stock: "in",
  },
];
