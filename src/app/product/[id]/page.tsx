import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";
import { getProductById, getRelatedProducts, getAllProducts } from "@/lib/dataFetching";
import { formatCurrency, generateProductSchema } from "@/lib/utils";
import { Star } from "lucide-react";

// ISR: Revalidate every 60 seconds
export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  // Generate static params for all products at build time
  const products = await getAllProducts();
  return products.map((product) => ({ id: product.id.toString() }));
}

export async function generateMetadata(
  { params }: ProductPageProps
): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(parseInt(id));

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  const url = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/product/${product.id}`;

  return {
    title: `${product.title} | Shop`,
    description: product.description,
    keywords: `${product.title}, ${product.category}, buy online`,
    openGraph: {
      title: product.title,
      description: product.description,
      type: "website",
      url,
      images: product.image ? [{ url: product.image }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(parseInt(id));

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.id);
  const productSchema = generateProductSchema(
    product,
    `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/product/${product.id}`
  );

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productSchema),
          }}
        />

        {/* Product Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
              <a href="/shop" className="hover:text-blue-600">
                Shop
              </a>
              <span>/</span>
              <span className="capitalize">{product.category}</span>
              <span>/</span>
              <span className="text-gray-900 font-semibold">{product.title}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              {/* Product Image */}
              <div className="relative h-96 md:h-full bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="flex flex-col">
                {/* Category & SKU */}
                <div className="mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                    {product.category}
                  </span>
                  {product.sku && (
                    <p className="text-sm text-gray-600 mt-2">SKU: {product.sku}</p>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {product.title}
                </h1>

                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={`${
                            i < Math.round(product.rating!.rate)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600">
                      {product.rating.rate} / 5 ({product.rating.count} reviews)
                    </span>
                  </div>
                )}

                {/* Price */}
                <p className="text-3xl font-bold text-blue-600 mb-6">
                  {formatCurrency(product.price)}
                </p>

                {/* Description */}
                <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                  {product.description}
                </p>

                {/* In Stock Badge */}
                <div className="mb-8">
                  {product.inStock ? (
                    <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
                      ✓ In Stock
                    </span>
                  ) : (
                    <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <div className="flex gap-4">
                  <AddToCartButton product={product} size="lg" />
                  <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition">
                    Add to Wishlist
                  </button>
                </div>

                {/* Shipping Info */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">🚚</span>
                      <div>
                        <p className="font-semibold text-gray-800">Free Shipping</p>
                        <p className="text-gray-600 text-sm">On orders over $50</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">🔄</span>
                      <div>
                        <p className="font-semibold text-gray-800">30-Day Returns</p>
                        <p className="text-gray-600 text-sm">Money-back guarantee</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <span className="text-2xl">🔒</span>
                      <div>
                        <p className="font-semibold text-gray-800">Secure Payment</p>
                        <p className="text-gray-600 text-sm">SSL encrypted checkout</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <section className="border-t border-gray-200 pt-16">
                <h2 className="text-2xl font-bold text-gray-800 mb-8">
                  Related Products
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {relatedProducts.map((relatedProduct) => (
                    <ProductCard key={relatedProduct.id} product={relatedProduct} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
