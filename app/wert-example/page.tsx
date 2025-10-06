"use client";

import { useCart } from '@/components/CartContext';
import WertCheckout from '@/components/WertCheckout';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Sample products for demo
const demoProducts = [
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
  }
];

export default function WertExamplePage() {
  const { cart, addToCart, total, clearCart } = useCart();
  const router = useRouter();
  const [message, setMessage] = useState<string>('');
  const [showCheckout, setShowCheckout] = useState(false);

  const handleAddToCart = (product: typeof demoProducts[0]) => {
    addToCart(product);
    setMessage(`✅ ${product.name} added to cart!`);
    setTimeout(() => setMessage(''), 3000);
  };

  const handlePaymentSuccess = () => {
    setMessage('🎉 Payment completed successfully! Redirecting...');
    
    // Clear cart and redirect
    setTimeout(() => {
      clearCart();
      router.push('/success');
    }, 2000);
  };

  const handlePaymentError = (error: string) => {
    console.error('Payment failed:', error);
    setMessage('❌ Payment failed. Please try again.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            � PexiBlock Integration Test Page
          </h1>
          <p className="text-xl text-slate-300 mb-6">
            Technical testing page for PexiBlock cryptocurrency integration.
          </p>
          <div className="flex justify-center gap-4 mb-6">
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              ← Main Shop
            </Link>
            <Link
              href="/products"
              className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              All Products
            </Link>
            <Link
              href="/cart"
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Cart ({cart.length})
            </Link>
          </div>
        </div>

        {message && (
          <div className={`max-w-2xl mx-auto mb-6 rounded-lg p-4 text-center font-semibold ${
            message.includes('successfully') || message.includes('added')
              ? 'bg-green-900/50 border border-green-700 text-green-200'
              : message.includes('failed')
              ? 'bg-red-900/50 border border-red-700 text-red-200'
              : 'bg-blue-900/50 border border-blue-700 text-blue-200'
          }`}>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Selection */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Demo Products</h2>
            <div className="space-y-4">
              {demoProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-slate-700/50 rounded-lg p-4 flex items-center gap-4"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{product.name}</h3>
                    <p className="text-slate-400 text-sm">{product.category}</p>
                    <p className="text-orange-400 font-bold">${product.price}</p>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-900/30 border border-blue-700 rounded-lg">
              <h3 className="text-blue-200 font-semibold mb-2">💡 Demo Instructions</h3>
              <ul className="text-blue-200 text-sm space-y-1">
                <li>• Add products to your cart using the buttons above</li>
                <li>• Your cart will show the total amount</li>
                <li>• Use the crypto checkout to test Wert integration</li>
                <li>• This is sandbox mode - no real payments</li>
              </ul>
            </div>
          </div>

          {/* Cart & Checkout */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Your Cart</h2>
            
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-400 mb-4">Your cart is empty</p>
                <p className="text-sm text-slate-500">Add some demo products to get started!</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between bg-slate-700/50 rounded-lg p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={50}
                          height={50}
                          className="rounded"
                        />
                        <div>
                          <h4 className="text-white font-medium text-sm">{item.name}</h4>
                          <p className="text-slate-400 text-xs">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-orange-400 font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-600 pt-4 mb-6">
                  <div className="flex justify-between items-center text-lg font-bold text-white">
                    <span>Total:</span>
                    <span className="text-orange-400">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="space-y-4">
                  <button
                    onClick={() => setShowCheckout(!showCheckout)}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200"
                  >
                    {showCheckout ? 'Hide' : 'Show'} Crypto Checkout
                  </button>

                  {showCheckout && (
                    <div className="bg-slate-700/30 rounded-lg p-4">
                      <WertCheckout
                        onSuccess={handlePaymentSuccess}
                        onError={handlePaymentError}
                      />
                    </div>
                  )}

                  <Link
                    href="/checkout"
                    className="block w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 px-6 rounded-lg font-semibold text-center transition-all duration-200"
                  >
                    Go to Full Checkout
                  </Link>

                  <button
                    onClick={clearCart}
                    className="w-full bg-slate-600 hover:bg-slate-500 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
            <h3 className="text-white font-semibold mb-4">Technical Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
              <div>
                <h4 className="font-semibold text-white mb-2">Pexiblock Configuration:</h4>
                <ul className="space-y-1">
                  <li>• Partner ID: {process.env.NEXT_PUBLIC_WERT_PARTNER_ID}</li>
                  <li>• Environment: Sandbox</li>
                  <li>• Network: Sepolia (Testnet)</li>
                  <li>• Currency: ETH</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Features Demonstrated:</h4>
                <ul className="space-y-1">
                  <li>• Cart integration</li>
                  <li>• Dynamic pricing</li>
                  <li>• Payment callbacks</li>
                  <li>• Error handling</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}