import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatCurrency, truncateText } from "@/lib/utils";
import { Star } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group cursor-pointer h-full flex flex-col">
        {/* Product Image */}
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            priority={false}
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-bold">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-lg text-gray-800 line-clamp-2 mb-2">
            {product.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {truncateText(product.description, 80)}
          </p>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-1 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < Math.round(product.rating!.rate)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                ({product.rating.count})
              </span>
            </div>
          )}

          {/* Price and Button */}
          <div className="flex items-center justify-between mt-auto">
            <span className="text-xl font-bold text-blue-600">
              {formatCurrency(product.price)}
            </span>
            <AddToCartButton product={product} size="sm" />
          </div>
        </div>
      </div>
    </Link>
  );
}
