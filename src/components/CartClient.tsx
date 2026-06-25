"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/cartStore";
import { formatCurrency } from "@/lib/utils";
import { MOCK_PRODUCTS } from "@/lib/mockData";

export default function CartClient() {
  const [mounted, setMounted] = useState(false);
  const cart = useCartStore((state) => state.cart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="text-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
        <p className="text-gray-600">Loading cart...</p>
      </div>
    );
  }

  const isEmpty = cart.items.length === 0;

  return (
    <div>
      {isEmpty ? (
        <div className="text-center py-12">
          <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Start shopping to add items to your cart.</p>
          <Link
            href="/shop"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  {cart.items.length} Item{cart.items.length !== 1 ? "s" : ""}
                </h2>
              </div>

              <div className="divide-y divide-gray-200">
                {cart.items.map((item) => {
                  const product = MOCK_PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;

                  return (
                    <div key={item.productId} className="p-6 flex gap-4">
                      <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={product.image} alt={product.title} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 mb-2">{product.title}</h3>
                        <p className="text-gray-600 text-sm mb-4">{formatCurrency(product.price)} each</p>
                        <div className="flex items-center gap-2 w-fit bg-gray-100 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="p-1 hover:bg-gray-200 rounded transition"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-3 py-1 font-semibold text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="p-1 hover:bg-gray-200 rounded transition"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-4">
                        <p className="text-2xl font-bold text-blue-600">{formatCurrency(product.price * item.quantity)}</p>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2"
                        >
                          <Trash2 size={18} />
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/shop"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cart.total)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>{formatCurrency(cart.total * 0.1)}</span>
                </div>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-800 mb-6">
                <span>Total</span>
                <span className="text-blue-600">{formatCurrency(cart.total * 1.1)}</span>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition mb-3">
                Proceed to Checkout
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-800 py-3 rounded-lg font-bold hover:border-gray-400 transition">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
