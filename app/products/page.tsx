"use client";

import ProductCard from "@/components/ProductCard";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Mini Succulent Plant",
    price: 2.99,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%2322c55e'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🌱 Plant%3C/text%3E%3C/svg%3E",
    category: "Plants"
  },
  {
    id: 2,
    name: "Colorful Pen Set",
    price: 2.49,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%233b82f6'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E✏️ Pens%3C/text%3E%3C/svg%3E",
    category: "Stationery"
  },
  {
    id: 3,
    name: "Tea Light Candles (4 pack)",
    price: 1.99,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%23f97316'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🕯️ Candles%3C/text%3E%3C/svg%3E",
    category: "Home"
  },
  {
    id: 4,
    name: "Cute Animal Stickers",
    price: 1.49,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%23ef4444'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🐱 Stickers%3C/text%3E%3C/svg%3E",
    category: "Stationery"
  },
  {
    id: 5,
    name: "Mini Notebook",
    price: 2.79,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%238b5cf6'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E📓 Notebook%3C/text%3E%3C/svg%3E",
    category: "Stationery"
  },
  {
    id: 6,
    name: "Decorative Paper Clips",
    price: 1.89,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%2310b981'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E📎 Clips%3C/text%3E%3C/svg%3E",
    category: "Office"
  },
  {
    id: 7,
    name: "Scented Eraser Set",
    price: 2.19,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%23f59e0b'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🗑️ Erasers%3C/text%3E%3C/svg%3E",
    category: "Stationery"
  },
  {
    id: 8,
    name: "Mini Cactus",
    price: 2.95,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%2316a34a'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🌵 Cactus%3C/text%3E%3C/svg%3E",
    category: "Plants"
  },
  {
    id: 9,
    name: "Washi Tape Roll",
    price: 2.29,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%233b82f6'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🎨 Tape%3C/text%3E%3C/svg%3E",
    category: "Craft"
  },
  {
    id: 10,
    name: "Stress Ball",
    price: 1.69,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%23f59e0b'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E⚽ Ball%3C/text%3E%3C/svg%3E",
    category: "Toys"
  },
  {
    id: 11,
    name: "Bookmark Set",
    price: 2.89,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%238b5cf6'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E🔖 Bookmarks%3C/text%3E%3C/svg%3E",
    category: "Stationery"
  },
  {
    id: 12,
    name: "Phone Ring Holder",
    price: 1.99,
    image: "data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%236366f1'/%3E%3Ctext x='150' y='150' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='0.3em'%3E📱 Ring%3C/text%3E%3C/svg%3E",
    category: "Tech"
  },

];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <div className="bg-slate-800 text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">🛍️ PexiShop</h1>
          <p className="text-xl mb-6">Amazing products under $3 - Quality meets affordability!</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-lg font-semibold">✨ All items $3 or less ✨</p>
            </div>
            <div className="bg-blue-600/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-lg font-semibold">₿ Now accepting cryptocurrency!</p>
            </div>
          </div>
          <Link 
            href="/wert-example"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span>₿</span>
            Try Crypto Payment Demo
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Featured Products</h2>
          <p className="text-slate-300 text-lg">Discover our carefully curated collection of 12 affordable treasures</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-8 mt-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg mb-2">Thank you for shopping with PexiShop! 💜</p>
          <p className="text-slate-400">Quality products at unbeatable prices</p>
        </div>
      </footer>
    </main>
  );
}
