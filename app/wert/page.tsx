"use client";

import { useEffect, useState } from "react";

export default function WertPage() {
  const [widgetUrl, setWidgetUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedCommodity, setSelectedCommodity] = useState<{commodity: string, network: string}>({
    commodity: "ETH",
    network: "sepolia"
  });

  // Supported commodity options for sandbox testing
  const commodityOptions = [
    { label: "ETH (Sepolia)", commodity: "ETH", network: "sepolia" },
    { label: "ETH (Ethereum)", commodity: "ETH", network: "ethereum" },
    { label: "BTC", commodity: "BTC", network: "bitcoin" },
  ];

  useEffect(() => {
    function initWert() {
      try {
        // Basic fiat onramp purchase - using selected commodity/network combination
        const payload = {
          address: "0x0000000000000000000000000000000000000000",
          commodity: selectedCommodity.commodity,
          network: selectedCommodity.network,
          partner_id: process.env.NEXT_PUBLIC_WERT_PARTNER_ID || "default",
        };

        const params = new URLSearchParams();
        Object.entries(payload).forEach(([key, value]) => {
          if (value && value.length > 0) {
            params.append(key, value);
          }
        });

        const origin = process.env.NEXT_PUBLIC_WERT_ORIGIN || "https://sandbox.wert.io";
        const url = `${origin}/purchase?${params.toString()}`;
        console.log('Wert widget URL:', url); // Debug log
        setWidgetUrl(url);
      } catch (err) {
        console.error('Error initializing Wert:', err);
        setError('Failed to initialize Wert widget');
      }
    }

    initWert();
  }, [selectedCommodity]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-2xl font-semibold mb-4">Buy Crypto with PexiBlock</h1>
      
      {/* Commodity Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Cryptocurrency:</label>
        <select 
          value={`${selectedCommodity.commodity}-${selectedCommodity.network}`}
          onChange={(e) => {
            const [commodity, network] = e.target.value.split('-');
            setSelectedCommodity({ commodity, network });
          }}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {commodityOptions.map((option) => (
            <option key={`${option.commodity}-${option.network}`} value={`${option.commodity}-${option.network}`}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <div className="text-red-600 p-4 border border-red-300 rounded-lg">
          <p>{error}</p>
          <p className="text-sm mt-2">Please check your environment configuration.</p>
        </div>
      ) : widgetUrl ? (
        <iframe
          src={widgetUrl}
          width="400"
          height="600"
          allow="camera;microphone;payment"
          className="rounded-lg shadow-lg border"
        />
      ) : (
        <p>Loading Wert widget...</p>
      )}
    </div>
  );
}
