"use client";

import { Product } from "@/types";
import { useCartStore } from "@/lib/cartStore";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

interface AddToCartButtonProps {
  product: Product;
  size?: "sm" | "md" | "lg";
}

export default function AddToCartButton({
  product,
  size = "md",
}: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!product.inStock) return;

    setIsAdding(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300));
      addItem(product, 1);
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 2000);
    } finally {
      setIsAdding(false);
    }
  };

  const sizeClasses = {
    sm: "px-2 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <div className="relative">
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock || isAdding}
        className={`
          ${sizeClasses[size]}
          flex items-center gap-2
          bg-blue-600 text-white rounded-lg
          hover:bg-blue-700 transition-all
          disabled:bg-gray-400 disabled:cursor-not-allowed
          font-semibold
        `}
      >
        <ShoppingCart size={16} />
        {isAdding ? "Adding..." : "Add"}
      </button>

      {showConfirm && (
        <div className="absolute top-full right-0 mt-2 bg-green-500 text-white px-3 py-2 rounded-lg whitespace-nowrap text-sm font-semibold">
          ✓ Added to cart!
        </div>
      )}
    </div>
  );
}
