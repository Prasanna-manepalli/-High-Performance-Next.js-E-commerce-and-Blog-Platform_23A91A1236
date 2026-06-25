import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import BlogPostCard from "@/components/BlogPostCard";
import { getAllProducts, getAllBlogPosts, getBlogCategories } from "@/lib/dataFetching";
import { generateOrganizationSchema } from "@/lib/utils";

// SSG - This page is generated at build time and cached
export const metadata: Metadata = {
  title: "Home | E-commerce & Blog Platform",
  description: "Discover high-performance e-commerce and blog content built with Next.js",
  keywords: "e-commerce, blog, Next.js, performance, optimization",
  openGraph: {
    title: "E-commerce & Blog Platform",
    description: "Discover high-performance e-commerce and blog content",
    type: "website",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  },
};

export default async function Home() {
  // Fetch data at build time (SSG)
  const [products, posts, categories] = await Promise.all([
    getAllProducts().then((prods) => prods.slice(0, 6)),
    getAllBlogPosts().then((blogPosts) => blogPosts.slice(0, 3)),
    getBlogCategories(),
  ]);

  const organizationSchema = generateOrganizationSchema();

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Welcome to E-Shop Blog
                </h1>
                <p className="text-xl mb-8 text-blue-100">
                  Discover amazing products and read insightful articles about web development, performance optimization, and modern web technologies.
                </p>
                <div className="flex gap-4">
                  <Link
                    href="/shop"
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
                  >
                    Shop Now
                  </Link>
                  <Link
                    href="/blog"
                    className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition"
                  >
                    Read Blog
                  </Link>
                </div>
              </div>
              <div className="relative h-96 hidden md:block">
                <Image
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop"
                  alt="Hero"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">High Performance</h3>
                <p className="text-gray-600">
                  Built with Next.js and optimized for speed. LCP &lt; 2.5s, FCP &lt; 1.8s.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">SEO Optimized</h3>
                <p className="text-gray-600">
                  Dynamic metadata, JSON-LD schemas, and structured data for maximum visibility.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">Advanced Rendering</h3>
                <p className="text-gray-600">
                  SSG, ISR, SSR, and CSR strategies for optimal data freshness and performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
              <Link
                href="/shop"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Blog Categories Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-gray-800">
              Blog Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/blog/category/${category.slug}`}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center group"
                >
                  <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-blue-600 transition">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                  <span className="text-blue-600 font-semibold">
                    {category.postCount} posts
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Blog Posts Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800">Latest Articles</h2>
              <Link
                href="/blog"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 text-white py-16">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Start shopping or reading our latest articles about web development and performance optimization.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/shop"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
              >
                Shop Now
              </Link>
              <Link
                href="/blog"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition"
              >
                Read Articles
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
