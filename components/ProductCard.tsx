"use client";

import { useCart } from "./CartContext";
import { useState } from "react";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category?: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    addToCart(product);
    
    // Add a small delay for visual feedback
    setTimeout(() => {
      setIsAdding(false);
    }, 300);
  };

  const getCategoryColor = (category?: string) => {
    const colors: { [key: string]: string } = {
      'Plants': 'bg-green-100 text-green-800',
      'Stationery': 'bg-blue-100 text-blue-800',
      'Home': 'bg-purple-100 text-purple-800',
      'Office': 'bg-gray-100 text-gray-800',
      'Craft': 'bg-pink-100 text-pink-800',
      'Toys': 'bg-yellow-100 text-yellow-800',
      'Tech': 'bg-indigo-100 text-indigo-800',
      'Health': 'bg-red-100 text-red-800',
      'Beauty': 'bg-rose-100 text-rose-800',
      'Accessories': 'bg-orange-100 text-orange-800'
    };
    return colors[category || ''] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group border border-slate-700">
      <div className="relative">
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={192}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.category && (
          <span className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(product.category)}`}>
            {product.category}
          </span>
        )}
        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
          Under $3!
        </div>
      </div>
      
      <div className="p-4">
        <h2 className="text-lg font-semibold text-white mb-2 line-clamp-2">{product.name}</h2>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-orange-400">${product.price.toFixed(2)}</span>
          <div className="flex items-center text-yellow-400">
            {'★'.repeat(5)}
            <span className="text-xs text-slate-400 ml-1">(4.8)</span>
          </div>
        </div>
        
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
            isAdding 
              ? 'bg-green-500 text-white transform scale-95' 
              : 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg'
          }`}
        >
          {isAdding ? (
            <span className="flex items-center justify-center">
              ✓ Added!
            </span>
          ) : (
            <span className="flex items-center justify-center">
              🛒 Add to Cart
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
