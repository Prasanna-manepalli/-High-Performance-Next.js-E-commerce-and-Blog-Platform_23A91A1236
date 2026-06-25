import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogPostCard from "@/components/BlogPostCard";
import { getBlogCategoryBySlug, getBlogPostsByCategory, getBlogCategories } from "@/lib/dataFetching";
import Link from "next/link";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  // Generate static params for all blog categories
  const categories = await getBlogCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata(
  { params }: CategoryPageProps
): Promise<Metadata> {
  const { slug } = await params;
  const category = await getBlogCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      description: "The blog category you are looking for does not exist.",
    };
  }

  return {
    title: `${category.name} | Blog Categories`,
    description: category.description,
    keywords: category.name,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getBlogCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = await getBlogPostsByCategory(category.slug);
  const allCategories = await getBlogCategories();

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.name}</h1>
            <p className="text-xl text-blue-100">{category.description}</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Categories Navigation */}
            <div className="mb-12">
              <Link
                href="/blog"
                className="text-blue-600 hover:text-blue-700 font-semibold mb-4 inline-block"
              >
                ← Back to All Articles
              </Link>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/blog"
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-full font-semibold hover:bg-gray-300 transition"
                >
                  All Articles
                </Link>
                {allCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/blog/category/${cat.slug}`}
                    className={`px-4 py-2 rounded-full font-semibold transition ${
                      cat.id === category.id
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Posts Grid */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-8">
                {posts.length} Articles in {category.name}
              </h2>
              {posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {posts.map((post) => (
                    <BlogPostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg mb-4">No posts found in this category.</p>
                  <Link
                    href="/blog"
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    Browse all articles →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
