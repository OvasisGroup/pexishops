"use client";

import React, { useState } from 'react';
import { useWertWidget } from '@wert-io/module-react-component';
import type {
  StaticOptions,
  ReactiveOptions,
} from '@wert-io/module-react-component';
import { useCart } from '@/components/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface WertCheckoutProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const WertCheckout: React.FC<WertCheckoutProps> = ({ 
  onSuccess, 
  onError 
}) => {
  const { cart, total, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  // Configure Wert widget options
  const staticOptions: StaticOptions = {
    partner_id: process.env.NEXT_PUBLIC_WERT_PARTNER_ID || 'default',
    origin: process.env.NEXT_PUBLIC_WERT_ORIGIN || 'https://sandbox.wert.io',
    commodity: 'ETH', // You can make this configurable
    network: 'sepolia', // Use mainnet for production
    // Set the purchase amount based on cart total
    commodity_amount: total,
  };

  // Reactive options with event listeners
  const reactiveOptions: ReactiveOptions = {
    listeners: {
      loaded: () => {
        console.log('Wert widget loaded');
        setIsLoading(false);
      },
      close: () => {
        console.log('Wert widget closed');
        setIsLoading(false);
      },
      error: (error: unknown) => {
        console.error('Wert widget error:', error);
        setIsLoading(false);
        onError?.('Payment failed. Please try again.');
      },
      'payment-status': (data: unknown) => {
        console.log('Payment status update:', data);
        if (data && typeof data === 'object' && 'status' in data && data.status === 'completed') {
          clearCart();
          onSuccess?.();
        }
      },
    },
    // Theme customization can be added here if needed
  };

  const { open } = useWertWidget(reactiveOptions);

  const handlePayWithWert = () => {
    if (cart.length === 0) {
      onError?.('Your cart is empty');
      return;
    }

    setIsLoading(true);
    
    try {
      // Open Wert widget with static options
      open(staticOptions);
    } catch (error) {
      console.error('Failed to open Wert widget:', error);
      setIsLoading(false);
      onError?.('Failed to open payment widget. Please try again.');
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          Pay with Cryptocurrency
        </CardTitle>
        <CardDescription>
          Secure crypto payment powered by Wert
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold text-sm text-blue-900 mb-2">Payment Details</h4>
          <div className="space-y-1 text-sm text-blue-800">
            <div className="flex justify-between">
              <span>Total Amount:</span>
              <span className="font-semibold">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Items:</span>
              <span>{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Method:</span>
              <span>Cryptocurrency (ETH)</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-sm">How it works:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Click &quot;Pay with Crypto&quot; to open the secure payment widget</li>
            <li>• Purchase cryptocurrency or use your existing wallet</li>
            <li>• Complete the payment securely through Wert</li>
            <li>• Receive instant confirmation of your order</li>
          </ul>
        </div>

        <Button 
          onClick={handlePayWithWert}
          disabled={isLoading || cart.length === 0}
          className="w-full bg-amber-500"
          size="lg"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Opening Payment...
            </div>
          ) : (
            <>Pay with Crypto - ${total.toFixed(2)}</>
          )}
        </Button>

        {cart.length === 0 && (
          <p className="text-sm text-red-600 text-center">
            Your cart is empty. Add items to proceed with payment.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default WertCheckout;