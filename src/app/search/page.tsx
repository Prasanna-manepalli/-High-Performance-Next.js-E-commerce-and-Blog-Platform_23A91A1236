import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import BlogPostCard from "@/components/BlogPostCard";
import { searchProducts, searchBlogPosts } from "@/lib/dataFetching";
import { formatCurrency } from "@/lib/utils";

interface SearchPageProps {
  searchParams: { q?: string };
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = searchParams.q?.trim();
  return {
    title: query
      ? `Search results for \"${query}\" | E-commerce & Blog Platform`
      : "Search | E-commerce & Blog Platform",
    description: query
      ? `Search results for ${query} across products and blog posts.`
      : "Search products and articles on the e-commerce and blog platform.",
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q?.trim() || "";
  const [productResults, blogResults] = query
    ? await Promise.all([searchProducts(query), searchBlogPosts(query)])
    : [[], []];

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Search</h1>
            <p className="text-xl text-blue-100">
              Search results for {query ? <span className="font-semibold">{query}</span> : "products and blog posts"}.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-semibold">
                ← Back to Blog
              </Link>
            </div>

            {!query ? (
              <div className="text-center py-24 border border-dashed border-gray-200 rounded-3xl">
                <p className="text-2xl font-semibold text-gray-800 mb-4">Enter a query to search.</p>
                <p className="text-gray-600">Try searching for a product, category or blog topic.</p>
              </div>
            ) : (
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Product Results ({productResults.length})
                  </h2>
                  {productResults.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {productResults.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">No products match your search.</p>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Blog Results ({blogResults.length})
                  </h2>
                  {blogResults.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {blogResults.map((post) => (
                        <BlogPostCard key={post.id} post={post} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">No blog posts match your search.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
