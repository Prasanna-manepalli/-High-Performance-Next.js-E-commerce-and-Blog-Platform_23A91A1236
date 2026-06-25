import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | E-commerce & Blog Platform",
  description: "Learn about our high-performance e-commerce and blog platform built with Next.js",
};

export default async function About() {
  // SSG: This page is generated at build time
  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl text-blue-100">
              Building next-generation web experiences with performance and user experience at our core.
            </p>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mission Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                We believe that web applications should be fast, accessible, and SEO-optimized by default. Our platform demonstrates best practices in modern web development using Next.js and advanced rendering strategies.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                This project serves as both a production-ready e-commerce and blog platform and an educational resource for developers seeking to master progressive rendering techniques.
              </p>
            </div>

            {/* Technologies Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Technologies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-4 text-gray-800">Frontend</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Next.js 14+ with App Router</li>
                    <li>• React 18+</li>
                    <li>• TypeScript</li>
                    <li>• Tailwind CSS</li>
                    <li>• Radix UI Components</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-4 text-gray-800">Optimization & Tools</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Image & Font Optimization</li>
                    <li>• Dynamic SEO & JSON-LD</li>
                    <li>• SWR for Data Fetching</li>
                    <li>• Zustand for State Management</li>
                    <li>• Zod for Validation</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Rendering Strategies Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Rendering Strategies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">SSG (Static Site Generation)</h3>
                  <p className="text-gray-600">
                    Homepage, About, and category pages are pre-rendered at build time for maximum performance.
                  </p>
                </div>
                <div className="border-l-4 border-green-600 pl-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">ISR (Incremental Static Regeneration)</h3>
                  <p className="text-gray-600">
                    Blog posts and products are statically generated but can be updated every 60 seconds in the background.
                  </p>
                </div>
                <div className="border-l-4 border-purple-600 pl-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">SSR (Server-Side Rendering)</h3>
                  <p className="text-gray-600">
                    Dashboard, cart, and search pages are rendered on-demand for personalized, dynamic content.
                  </p>
                </div>
                <div className="border-l-4 border-orange-600 pl-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">CSR (Client-Side Rendering)</h3>
                  <p className="text-gray-600">
                    Comments and live search use client-side rendering for interactive, non-blocking experiences.
                  </p>
                </div>
              </div>
            </div>

            {/* Performance Goals Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Performance Targets</h2>
              <div className="bg-blue-50 border-2 border-blue-200 p-8 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">1.8s</div>
                    <p className="text-gray-700">First Contentful Paint (FCP)</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">2.5s</div>
                    <p className="text-gray-700">Largest Contentful Paint (LCP)</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">0.1</div>
                    <p className="text-gray-700">Cumulative Layout Shift (CLS)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Key Features</h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Advanced rendering strategies (SSG, ISR, SSR, CSR)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Comprehensive e-commerce platform with shopping cart</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Full-featured blog with comments and categories</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Dynamic SEO metadata and JSON-LD structured data</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Image and font optimization with next/image and next/font</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Client-side rendering for interactive components</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>REST API with validation and error handling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Comprehensive testing suite (Jest + Playwright)</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Explore?</h3>
              <div className="flex gap-4 justify-center">
                <Link
                  href="/shop"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                >
                  Shop
                </Link>
                <Link
                  href="/blog"
                  className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
                >
                  Read Blog
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
