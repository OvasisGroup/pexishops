# Wert Cryptocurrency Payment Integration

This project includes a complete integration with [Wert](https://wert.io/) for cryptocurrency payments, allowing customers to pay with crypto or purchase crypto to complete their orders.

## 🚀 Features

- **Dual Payment Options**: Traditional payment via PexiBlock and cryptocurrency via Wert
- **Seamless Integration**: Pre-filled customer information from checkout form
- **Secure Processing**: All crypto payments handled securely by Wert
- **Flexible Configuration**: Support for multiple cryptocurrencies and networks
- **TypeScript Support**: Fully typed components with proper error handling

## 📦 Components

### 1. WertCheckout Component (`components/WertCheckout.tsx`)
A comprehensive checkout component that integrates with your cart system.

**Features:**
- Pre-fills customer information
- Calculates total from cart
- Handles success/error callbacks
- Responsive design with Tailwind CSS

**Usage:**
```tsx
<WertCheckout
  customerDetails={customerDetails}
  onSuccess={() => router.push('/success')}
  onError={(error) => setError(error)}
/>
```

### 2. WertButton Component (`components/WertButton.tsx`)
A simple, reusable button component for quick Wert widget integration.

**Usage:**
```tsx
<WertButton
  commodity="ETH"
  network="sepolia"
  commodityAmount={0.01}
  onSuccess={handleSuccess}
  onError={handleError}
  className="your-custom-styles"
>
  Buy Crypto
</WertButton>
```

## ⚙️ Configuration

### Environment Variables

Create or update your `.env.local` file:

```env
# Wert Configuration
NEXT_PUBLIC_WERT_PARTNER_ID=default
NEXT_PUBLIC_WERT_ORIGIN=https://sandbox.wert.io

# For production, use:
# NEXT_PUBLIC_WERT_PARTNER_ID=your_partner_id
# NEXT_PUBLIC_WERT_ORIGIN=https://widget.wert.io
```

### Getting Production Credentials

1. Visit [Wert.io](https://wert.io/) and create an account
2. Complete the partner onboarding process
3. Obtain your production `partner_id`
4. Update environment variables for production

## 🔧 Installation

The necessary packages are already installed:

```json
{
  "@wert-io/module-react-component": "latest"
}
```

## 📱 Usage Examples

### Basic Integration in Checkout

The main checkout page (`app/checkout/page.tsx`) now includes both payment methods:

1. **Traditional Payment**: Existing PexiBlock integration
2. **Cryptocurrency Payment**: New Wert integration

Users can switch between payment methods using the selection interface.

### Standalone Usage

You can also use the WertButton component anywhere in your app:

```tsx
import WertButton from '@/components/WertButton';

function ProductPage() {
  return (
    <WertButton
      commodity="ETH"
      network="ethereum"
      commodityAmount={productPrice}
      onSuccess={() => console.log('Payment successful!')}
    >
      Buy with Crypto
    </WertButton>
  );
}
```

## 🌐 Supported Networks & Currencies

Wert supports multiple cryptocurrencies and networks:

**Popular Options:**
- **ETH**: Ethereum mainnet, Sepolia testnet
- **BTC**: Bitcoin
- **USDC**: USD Coin on various networks
- **USDT**: Tether on various networks

**Networks:**
- `ethereum` (mainnet)
- `sepolia` (testnet)
- `polygon`
- `bsc` (Binance Smart Chain)
- And many more...

## 🎨 Customization

### Styling

Both components use Tailwind CSS and can be customized:

```tsx
<WertButton
  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
>
  Custom Styled Button
</WertButton>
```

### Theme Configuration

You can customize the Wert widget theme:

```tsx
const reactiveOptions: ReactiveOptions = {
  theme: {
    color: {
      main: '#3B82F6',      // Your brand color
      secondary: '#1F2937',  // Secondary color
    },
  },
  // ... other options
};
```

## 🔒 Security Considerations

1. **Environment Variables**: Always use environment variables for sensitive configuration
2. **HTTPS**: Ensure your site uses HTTPS in production
3. **Partner ID**: Keep your production partner ID secure
4. **Validation**: Always validate payment completion on your backend

## 🧪 Testing

### Development Testing

1. Use the sandbox environment with test credentials
2. Visit `/wert-example` to test the integration
3. No real money is processed in sandbox mode

### Production Testing

1. Update environment variables to production values
2. Test with small amounts first
3. Verify webhook integrations (if implemented)

## 📚 API Reference

### WertCheckout Props

| Prop | Type | Description |
|------|------|-------------|
| `customerDetails` | `CustomerDetails` | Customer information object |
| `onSuccess` | `() => void` | Callback for successful payment |
| `onError` | `(error: string) => void` | Callback for payment errors |

### WertButton Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `commodity` | `string` | `'ETH'` | Cryptocurrency to purchase |
| `network` | `string` | `'sepolia'` | Blockchain network |
| `commodityAmount` | `number` | `undefined` | Amount to purchase |
| `onSuccess` | `(data: unknown) => void` | `undefined` | Success callback |
| `onError` | `(error: unknown) => void` | `undefined` | Error callback |
| `onClose` | `() => void` | `undefined` | Widget close callback |
| `className` | `string` | `''` | Additional CSS classes |
| `children` | `ReactNode` | `'Open Wert Widget'` | Button content |

## 🐛 Troubleshooting

### Common Issues

1. **Widget not opening**: Check environment variables and network connection
2. **TypeScript errors**: Ensure all required props are provided
3. **Styling issues**: Verify Tailwind CSS classes are available
4. **Payment not completing**: Check event listeners and callbacks

### Debug Mode

Enable debug logging by checking the browser console - all Wert events are logged.

## 📞 Support

- **Wert Documentation**: [docs.wert.io](https://docs.wert.io/)
- **Wert Support**: Contact through their official channels
- **Component Issues**: Check the implementation in the components directory

## 🚀 Deployment

### Vercel/Netlify
1. Set environment variables in your deployment platform
2. Ensure the domain is registered with Wert (for production)
3. Test thoroughly before going live

### Other Platforms
Follow your platform's environment variable setup process and ensure HTTPS is enabled.