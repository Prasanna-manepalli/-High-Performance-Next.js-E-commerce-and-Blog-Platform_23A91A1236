import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogPostCard from "@/components/BlogPostCard";
import { getAllBlogPosts, getBlogCategories } from "@/lib/dataFetching";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | E-commerce & Blog Platform",
  description: "Read articles about web development, Next.js, performance optimization, and SEO",
  keywords: "blog, web development, Next.js, performance, optimization, SEO",
};

export default async function BlogIndex() {
  // SSG: All blog data is fetched at build time
  const [posts, categories] = await Promise.all([
    getAllBlogPosts(),
    getBlogCategories(),
  ]);

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
            <p className="text-xl text-blue-100">
              Insights about web development, performance optimization, and modern technologies.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Categories */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Categories</h2>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/blog"
                  className="px-4 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition"
                >
                  All Articles
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/blog/category/${category.slug}`}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-full font-semibold hover:bg-gray-300 transition"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-8">
                {posts.length} Articles
              </h2>
              {posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {posts.map((post) => (
                    <BlogPostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">No blog posts found.</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
