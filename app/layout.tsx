import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "PexiShop - Amazing Products Under $3",
  description: "Discover quality products at unbeatable prices. Everything under $3!",
};

function Navigation() {
  return (
    <nav className="bg-slate-800 shadow-lg sticky top-0 z-50 border-b border-slate-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <Image 
              src="/pexiblock.svg" 
              alt="PexiShop Logo" 
              width={120}
              height={32}
              className="h-8 w-auto"
            />
          </Link>
          
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center space-x-1 text-sm text-slate-300">
              <span className="text-green-400 font-semibold">✓</span>
              <span>All items under $3</span>
            </div>
            
            <Link 
              href="/cart" 
              className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <ShoppingCartIcon className="h-5 w-5" />
              <span className="font-semibold">Cart</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white">
        <CartProvider>
          <Navigation />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
