"use client";

import { useCart } from "@/components/CartContext";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();

  const handleCheckout = () => {
    // Redirect to checkout page
    window.location.href = '/checkout';
  };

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
          <div className="text-center">
            <div className="bg-slate-800 rounded-2xl shadow-lg p-12 max-w-md mx-auto border border-slate-700">
              <div className="text-6xl mb-6">🛒</div>
              <h2 className="text-2xl font-semibold text-white mb-4">Your cart is empty</h2>
              <p className="text-slate-300 mb-8">Add some items to your cart.</p>
              <Link 
                href="/"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-200"
              >
                Start Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-700">
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between border-b border-slate-700 pb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-slate-700 rounded-lg flex items-center justify-center">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="rounded-lg object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg">{item.name}</h3>
                        <p className="text-slate-400">Quantity: {item.quantity}</p>
                        <p className="text-orange-400 font-semibold">${item.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-white font-bold text-xl">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-2xl font-bold text-white">Total:</span>
                  <span className="text-3xl font-bold text-orange-400">${total.toFixed(2)}</span>
                </div>

                <div className="mt-8 space-y-4">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center"
                  >
                    <span className="mr-2">�</span>
                    Proceed to Checkout
                  </button>
                </div>

                <div className="mt-6 text-center">
                  <Link
                    href="/"
                    className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="bg-slate-800/50 rounded-lg p-6 max-w-2xl mx-auto border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-2">🔒 Secure Payment</h3>
                <p className="text-slate-300 text-sm">
                  Powered by PexiBlock - Your payment information is processed securely.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
