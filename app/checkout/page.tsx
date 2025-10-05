"use client";

import { useCart } from "@/components/CartContext";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ShoppingCartIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import WertCheckout from "@/components/WertCheckout";
import { useRouter } from "next/navigation";

interface CustomerDetails {
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export default function CheckoutPage() {
  const { cart, total } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'traditional' | 'crypto'>('traditional');
  const router = useRouter();
  
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    email: "",
    first_name: "",
    last_name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postal_code: "",
    country: "US"
  });

  const [formErrors, setFormErrors] = useState<Partial<CustomerDetails>>({});

  const validateForm = (): boolean => {
    const errors: Partial<CustomerDetails> = {};
    
    if (!customerDetails.email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(customerDetails.email)) errors.email = "Invalid email format";
    
    if (!customerDetails.first_name) errors.first_name = "First name is required";
    if (!customerDetails.last_name) errors.last_name = "Last name is required";
    if (!customerDetails.phone) errors.phone = "Phone number is required";
    if (!customerDetails.address) errors.address = "Address is required";
    if (!customerDetails.city) errors.city = "City is required";
    if (!customerDetails.state) errors.state = "State is required";
    if (!customerDetails.postal_code) errors.postal_code = "Postal code is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof CustomerDetails, value: string) => {
    setCustomerDetails(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleCheckout = async () => {
    if (!validateForm()) {
      setError("Please fill in all required fields correctly.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          total: total,
          cart: cart,
          customer_details: customerDetails,
          external_reference: `PEXISHOP-${Date.now()}`
        }),
      });

      const data = await response.json();

      if (data.success && data.payment_url) {
        // Redirect to PexiBlock payment page
        window.location.href = data.payment_url;
      } else {
        setError(data.message || data.details || 'Payment failed');
        console.error('Checkout error:', data);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setError('An error occurred during checkout. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-slate-800 rounded-2xl shadow-lg p-12 max-w-md mx-auto border border-slate-700">
            <div className="text-6xl mb-6">🛒</div>
            <h2 className="text-2xl font-semibold text-white mb-4">Your cart is empty</h2>
            <p className="text-slate-300 mb-8">Add some items to your cart before checkout.</p>
            <Link 
              href="/"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-200"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <ShoppingCartIcon className="h-12 w-12 text-orange-400 mr-3" />
            <h1 className="text-4xl font-bold text-white">Checkout</h1>
          </div>
          <p className="text-slate-300">Complete your order information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Customer Information Form */}
          <div className="bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-700">
            <h2 className="text-2xl font-semibold text-white mb-6">Customer Information</h2>
            
            <div className="space-y-6">
              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={customerDetails.first_name}
                      onChange={(e) => handleInputChange('first_name', e.target.value)}
                      className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        formErrors.first_name ? 'border-red-500' : 'border-slate-600'
                      }`}
                      placeholder="Enter your first name"
                    />
                    {formErrors.first_name && (
                      <p className="text-red-400 text-sm mt-1">{formErrors.first_name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={customerDetails.last_name}
                      onChange={(e) => handleInputChange('last_name', e.target.value)}
                      className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        formErrors.last_name ? 'border-red-500' : 'border-slate-600'
                      }`}
                      placeholder="Enter your last name"
                    />
                    {formErrors.last_name && (
                      <p className="text-red-400 text-sm mt-1">{formErrors.last_name}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={customerDetails.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        formErrors.email ? 'border-red-500' : 'border-slate-600'
                      }`}
                      placeholder="Enter your email"
                    />
                    {formErrors.email && (
                      <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={customerDetails.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        formErrors.phone ? 'border-red-500' : 'border-slate-600'
                      }`}
                      placeholder="+1 (555) 123-4567"
                    />
                    {formErrors.phone && (
                      <p className="text-red-400 text-sm mt-1">{formErrors.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Billing Address */}
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Billing Address</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={customerDetails.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                        formErrors.address ? 'border-red-500' : 'border-slate-600'
                      }`}
                      placeholder="123 Main Street"
                    />
                    {formErrors.address && (
                      <p className="text-red-400 text-sm mt-1">{formErrors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        value={customerDetails.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                          formErrors.city ? 'border-red-500' : 'border-slate-600'
                        }`}
                        placeholder="Enter your city"
                      />
                      {formErrors.city && (
                        <p className="text-red-400 text-sm mt-1">{formErrors.city}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        value={customerDetails.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                          formErrors.state ? 'border-red-500' : 'border-slate-600'
                        }`}
                        placeholder="State/Province"
                      />
                      {formErrors.state && (
                        <p className="text-red-400 text-sm mt-1">{formErrors.state}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        value={customerDetails.postal_code}
                        onChange={(e) => handleInputChange('postal_code', e.target.value)}
                        className={`w-full px-4 py-3 bg-slate-700 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                          formErrors.postal_code ? 'border-red-500' : 'border-slate-600'
                        }`}
                        placeholder="12345"
                      />
                      {formErrors.postal_code && (
                        <p className="text-red-400 text-sm mt-1">{formErrors.postal_code}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Country *
                      </label>
                      <select
                        value={customerDetails.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="GB">United Kingdom</option>
                        <option value="AU">Australia</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="JP">Japan</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-slate-800 rounded-2xl shadow-lg p-8 border border-slate-700">
            <h2 className="text-2xl font-semibold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="rounded-lg object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-white font-medium text-sm">{item.name}</h3>
                      <p className="text-slate-400 text-xs">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-orange-400 font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-700 pt-4 mb-6">
              <div className="flex justify-between text-xl font-bold text-white">
                <span>Total</span>
                <span className="text-orange-400">${total.toFixed(2)}</span>
              </div>
              <p className="text-slate-400 text-sm mt-2">
                Tax and shipping calculated at checkout
              </p>
            </div>

            {error && (
              <div className="bg-red-900/50 border border-red-700 rounded-lg p-4 mb-6">
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <div className="space-y-6">
              {/* Payment Method Selection */}
              <div className="space-y-4">
                <h3 className="text-white font-semibold text-lg">Choose Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setPaymentMethod('traditional')}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      paymentMethod === 'traditional'
                        ? 'border-orange-500 bg-orange-500/10 text-white'
                        : 'border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💳</span>
                      <div>
                        <h4 className="font-semibold">Traditional Payment</h4>
                        <p className="text-sm opacity-75">Credit/Debit Card via PexiBlock</p>
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      paymentMethod === 'crypto'
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">₿</span>
                      <div>
                        <h4 className="font-semibold">Cryptocurrency</h4>
                        <p className="text-sm opacity-75">Pay with ETH or other crypto</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Payment Section */}
              {paymentMethod === 'traditional' ? (
                <button
                  onClick={handleCheckout}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span className="mr-2">💳</span>
                      Complete Order - ${total.toFixed(2)}
                    </>
                  )}
                </button>
              ) : (
                <div className="bg-slate-800/50 rounded-xl p-6">
                  <WertCheckout
                    onSuccess={() => {
                      router.push('/success');
                    }}
                    onError={(errorMessage) => {
                      setError(errorMessage);
                    }}
                  />
                </div>
              )}

              <Link
                href="/cart"
                className="w-full bg-transparent border-2 border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white py-3 px-6 rounded-xl font-medium transition-all duration-200 flex items-center justify-center"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Cart
              </Link>
            </div>

            <div className="mt-8 text-center">
              <div className="bg-slate-700/50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-white mb-1">🔒 Secure Checkout</h3>
                <p className="text-slate-300 text-xs">
                  {paymentMethod === 'traditional' 
                    ? 'Your payment information is processed securely by PexiBlock'
                    : 'Your crypto payments are processed securely by Wert'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}