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

export const products: Product[] = [
  { id: "1", name: "Organic Fresh Strawberries 500g", category: "Fruits", price: 6.99, oldPrice: 9.99, rating: 4.8, reviews: 245, image: strawberries, badge: { label: "Sale", tone: "sale" }, stock: "in" },
  { id: "2", name: "Farm Fresh Broccoli Premium", category: "Vegetables", price: 3.49, oldPrice: 4.99, rating: 4.6, reviews: 132, image: broccoli, badge: { label: "Organic", tone: "organic" }, stock: "in" },
  { id: "3", name: "Cavendish Bananas 1kg Bunch", category: "Fruits", price: 2.99, rating: 4.9, reviews: 512, image: bananas, badge: { label: "Hot", tone: "hot" }, stock: "in" },
  { id: "4", name: "Cold-Pressed Fresh Orange Juice 1L", category: "Beverages", price: 5.99, oldPrice: 7.49, rating: 4.7, reviews: 87, image: juice, badge: { label: "New", tone: "new" }, stock: "low" },
  { id: "5", name: "Vine-Ripened Cherry Tomatoes 400g", category: "Vegetables", price: 4.29, oldPrice: 5.49, rating: 4.5, reviews: 198, image: tomatoes, stock: "in" },
  { id: "6", name: "Hass Avocado Premium Pack of 4", category: "Fruits", price: 7.99, oldPrice: 9.99, rating: 4.8, reviews: 334, image: avocado, badge: { label: "Sale", tone: "sale" }, stock: "in" },
  { id: "7", name: "Artisan Sourdough Loaf Fresh Baked", category: "Bakery", price: 5.49, rating: 4.9, reviews: 156, image: bread, badge: { label: "Hot", tone: "hot" }, stock: "low" },
  { id: "8", name: "Whole Organic Milk Glass Bottle 1L", category: "Dairy", price: 4.99, oldPrice: 6.49, rating: 4.7, reviews: 289, image: milk, badge: { label: "Organic", tone: "organic" }, stock: "in" },
  { id: "9", name: "Premium Belgian Dark Chocolate Bar", category: "Snacks", price: 3.99, oldPrice: 4.99, rating: 4.6, reviews: 421, image: chocolate, badge: { label: "Sale", tone: "sale" }, stock: "in" },
  { id: "10", name: "Mixed Berry Smoothie Pack 6 Bottles", category: "Beverages", price: 12.99, oldPrice: 15.99, rating: 4.7, reviews: 67, image: juice, badge: { label: "New", tone: "new" }, stock: "in" },
];
