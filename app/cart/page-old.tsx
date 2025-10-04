"use client";

import { useCart } from "@/components/CartContext";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();

  return (
    <main className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <ShoppingCartIcon className="h-12 w-12 text-orange-400 mr-3" />
            <h1 className="text-4xl font-bold text-white">Your Shopping Cart</h1>
          </div>
          <p className="text-slate-300">Review your items and proceed to checkout</p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-slate-800 rounded-2xl shadow-lg p-12 max-w-md mx-auto border border-slate-700">
              <div className="flex justify-center mb-6">
                <ShoppingCartIcon className="h-16 w-16 text-slate-500" />
              </div>
              <h2 className="text-2xl font-semibold text-white mb-4">Your cart is empty</h2>
              <p className="text-slate-300 mb-8">Looks like you haven&apos;t added any items to your cart yet.</p>
              <Link 
                href="/"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Start Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-slate-700">
                <div className="p-6 border-b border-slate-700">
                  <div className="flex items-center">
                    <ShoppingCartIcon className="h-6 w-6 text-orange-400 mr-2" />
                    <h2 className="text-xl font-semibold text-white">Cart Items ({cart.length})</h2>
                  </div>
                </div>
                <div className="divide-y divide-slate-700">
                  {cart.map((item) => (
                    <div key={item.id} className="p-6 flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={80}
                          height={80}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-white truncate">{item.name}</h3>
                        {item.category && (
                          <p className="text-sm text-slate-400">{item.category}</p>
                        )}
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-lg font-bold text-orange-400">${item.price.toFixed(2)}</span>
                          <span className="text-slate-400">×</span>
                          <span className="text-lg font-semibold text-white">{item.quantity}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <span className="text-lg font-bold text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-400 hover:text-red-300 text-sm font-medium hover:underline transition-colors duration-200"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800 rounded-2xl shadow-lg p-6 sticky top-24 border border-slate-700">
                <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-slate-300">
                    <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Shipping</span>
                    <span className="text-green-400 font-semibold">Free</span>
                  </div>
                  <div className="border-t border-slate-700 pt-4">
                    <div className="flex justify-between text-xl font-bold text-white">
                      <span>Total</span>
                      <span className="text-orange-400">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Crypto Payment Option */}
                <Link
                  href="/wert-checkout"
                  className="w-full block py-4 rounded-xl font-semibold text-white text-lg transition-all duration-200 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-md hover:shadow-lg text-center"
                >
                  <span className="flex items-center justify-center">
                    <span className="mr-2">💎</span>
                    Checkout with Crypto
                  </span>
                </Link>

                {/* Traditional Card Payment */}
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className={`w-full py-4 rounded-xl font-semibold text-white text-lg transition-all duration-200 ${
                    loading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    "Pay with Card �"
                  )}
                </button>

                <div className="mt-4 text-center">
                  <p className="text-slate-400 text-sm">
                    <span className="inline-flex items-center">
                      <span className="mr-1">🔒</span>
                      Secure crypto payments powered by Wert.io
                    </span>
                  </p>
                </div>

                <div className="mt-4 text-center">
                  <Link 
                    href="/"
                    className="text-orange-400 hover:text-orange-300 font-medium hover:underline"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {response && (
          <div className="mt-8 bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Checkout Response</h3>
            <pre className="bg-slate-900 p-4 rounded-lg text-sm overflow-x-auto text-slate-300">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
