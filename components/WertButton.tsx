"use client";

import React, { useState } from 'react';
import { useWertWidget } from '@wert-io/module-react-component';
import type {
  StaticOptions,
  ReactiveOptions,
} from '@wert-io/module-react-component';

interface WertButtonProps {
  commodity?: string;
  network?: string;
  commodityAmount?: number;
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}

const WertButton: React.FC<WertButtonProps> = ({
  commodity = 'ETH',
  network = 'sepolia',
  commodityAmount,
  onSuccess,
  onError,
  onClose,
  className = '',
  children
}) => {
  const [isLoading, setIsLoading] = useState(false);

  // Static options for Wert widget
  const options: StaticOptions = {
    partner_id: process.env.NEXT_PUBLIC_WERT_PARTNER_ID || 'default',
    origin: process.env.NEXT_PUBLIC_WERT_ORIGIN || 'https://sandbox.wert.io',
    commodity,
    network,
    ...(commodityAmount && { commodity_amount: commodityAmount }),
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
        onClose?.();
      },
      error: (error: unknown) => {
        console.error('Wert widget error:', error);
        setIsLoading(false);
        onError?.(error);
      },
      'payment-status': (data: unknown) => {
        console.log('Wert payment status:', data);
        // Handle payment completion
        if (data && typeof data === 'object' && 'status' in data && data.status === 'completed') {
          setIsLoading(false);
          onSuccess?.(data);
        }
      },
    },
  };

  const { open } = useWertWidget(reactiveOptions);

  const handleClick = () => {
    setIsLoading(true);
    try {
      open(options);
    } catch (error) {
      console.error('Failed to open Wert widget:', error);
      setIsLoading(false);
      onError?.(error);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`${className} ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Opening Wert...
        </div>
      ) : (
        children || 'Open Wert Widget'
      )}
    </button>
  );
};

export default WertButton;