import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/dataFetching";

export const metadata: Metadata = {
  title: "Shop | E-commerce & Blog Platform",
  description: "Browse our collection of premium electronics and accessories",
  keywords: "shop, products, electronics, buy online",
};

interface ShopPageProps {
  searchParams: { category?: string };
}

export const dynamic = "force-static";

export default async function Shop({ searchParams }: ShopPageProps) {
  const products = await getAllProducts();
  const categories = [...new Set(products.map((p) => p.category))];
  const selectedCategory = searchParams.category?.toLowerCase() || "";
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category.toLowerCase() === selectedCategory)
    : products;

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop</h1>
            <p className="text-xl text-blue-100">
              Discover our premium selection of products
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Categories Filter */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Categories</h2>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/shop"
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    !selectedCategory
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
                >
                  All Products
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category}
                    href={`/shop?category=${category}`}
                    className={`px-4 py-2 rounded-full font-semibold transition capitalize ${
                      category.toLowerCase() === selectedCategory
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                    }`}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-8">
                {products.length} Products
              </h2>
              {products.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">No products found.</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
