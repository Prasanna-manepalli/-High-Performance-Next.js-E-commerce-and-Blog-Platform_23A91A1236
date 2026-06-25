import { cookies } from "next/headers";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CartClient from "@/components/CartClient";
import { formatCurrency } from "@/lib/utils";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { CartItem } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cart | E-commerce & Blog Platform",
  description: "View and manage items in your shopping cart.",
};

interface CartCookie {
  items: CartItem[];
  total: number;
  itemCount: number;
}

function parseCartCookie(value: string | null): CartCookie {
  if (!value) {
    return { items: [], total: 0, itemCount: 0 };
  }

  try {
    return JSON.parse(decodeURIComponent(value));
  } catch {
    return { items: [], total: 0, itemCount: 0 };
  }
}

export default async function CartPage() {
  const cookieStore = await cookies();
  const cartCookie = parseCartCookie(cookieStore.get("cart")?.value || null);
  const hasItems = cartCookie.items.length > 0;

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-gray-50">
        <section className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {hasItems ? (
              <div className="bg-white rounded-3xl shadow-md p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Server-side cart preview</h2>
                <p className="text-gray-600 mb-6">
                  This cart page is rendered dynamically on every request. The cart data is read from the session cookie and rendered by the server.
                </p>
                <div className="divide-y divide-gray-200">
                  {cartCookie.items.map((item) => {
                    const product = MOCK_PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div key={item.productId} className="py-6 flex flex-wrap gap-4">
                        <div className="relative w-28 h-28 bg-gray-100 rounded-lg overflow-hidden">
                          <Image src={product.image} alt={product.title} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-[220px]">
                          <h3 className="font-semibold text-gray-800">{product.title}</h3>
                          <p className="text-gray-600">{item.quantity} × {formatCurrency(product.price)}</p>
                        </div>
                        <div className="text-right min-w-[160px]">
                          <p className="font-bold text-blue-600">{formatCurrency(product.price * item.quantity)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-gray-700">
                  <p className="font-semibold">Subtotal: {formatCurrency(cartCookie.total)}</p>
                  <div className="space-x-2">
                    <Link href="/shop" className="text-blue-600 hover:text-blue-700 font-semibold">
                      Continue Shopping
                    </Link>
                    <Link href="/checkout" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">
                      Proceed to Checkout
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-3xl shadow-md">
                <p className="text-2xl font-semibold text-gray-800 mb-4">Your cart is currently empty.</p>
                <p className="text-gray-600 mb-6">Add items from the shop to see them here.</p>
                <Link href="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
                  Browse Products
                </Link>
              </div>
            )}

            <div className="mt-12">
              <CartClient />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
