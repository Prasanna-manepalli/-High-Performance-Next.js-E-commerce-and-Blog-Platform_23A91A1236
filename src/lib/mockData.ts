import { BlogPost, BlogCategory, Product } from "@/types";

// Blog Categories (Mock Data)
export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    id: 1,
    name: "Technology",
    slug: "technology",
    description: "Articles about web development, JavaScript, and React",
    postCount: 5,
  },
  {
    id: 2,
    name: "Next.js",
    slug: "nextjs",
    description: "Deep dives into Next.js framework and SSR/SSG",
    postCount: 4,
  },
  {
    id: 3,
    name: "Performance",
    slug: "performance",
    description: "Web performance optimization and Core Web Vitals",
    postCount: 3,
  },
  {
    id: 4,
    name: "SEO",
    slug: "seo",
    description: "Search engine optimization and metadata management",
    postCount: 2,
  },
];

// Mock Blog Posts (with enhanced content)
export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "understanding-ssr-ssg-isr",
    title: "Understanding SSR, SSG, and ISR in Next.js",
    body: `Server-Side Rendering (SSR), Static Site Generation (SSG), and Incremental Static Regeneration (ISR) are three fundamental rendering strategies in Next.js.

SSR generates HTML on each request, providing fresh data but requiring server resources for every page view. It's ideal for personalized content and real-time data.

SSG generates HTML at build time, resulting in the fastest performance and lowest server costs. However, content updates require a rebuild.

ISR combines the benefits of both: pages are statically generated but can be updated in the background at defined intervals without requiring a full rebuild.

Choose SSR for dynamic, user-specific content. Choose SSG for static content that rarely changes. Choose ISR for content that updates periodically but doesn't require real-time accuracy.`,
    excerpt: "Learn the differences between SSR, SSG, and ISR rendering strategies in Next.js",
    author: "Sarah Chen",
    authorBio: "Full-stack engineer and Next.js enthusiast with 5 years of experience",
    category: "nextjs",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
    createdAt: "2026-06-01",
    updatedAt: "2026-06-20",
    readTime: 8,
  },
  {
    id: 2,
    slug: "core-web-vitals-optimization",
    title: "Core Web Vitals: Complete Guide to Performance Optimization",
    body: `Core Web Vitals are a set of metrics that Google considers important for a webpage's overall user experience.

Largest Contentful Paint (LCP) measures loading performance. It marks the point when the largest content element becomes visible in the viewport.

First Contentful Paint (FCP) measures the time to first meaningful paint.

Cumulative Layout Shift (CLS) measures visual stability, avoiding unexpected layout changes.

To optimize LCP: use next/image for images, optimize fonts with next/font, implement code splitting, and prioritize critical resources.

To optimize FCP: minimize CSS, defer non-critical JavaScript, and use preconnect for external origins.

To minimize CLS: reserve space for dynamic content, use transform-based animations, and avoid injecting content above existing content.`,
    excerpt: "Master Core Web Vitals and achieve excellent performance metrics",
    author: "Alex Rodriguez",
    authorBio: "Performance engineer specializing in page speed optimization",
    category: "performance",
    image: "https://images.unsplash.com/photo-1460925895917-aeb19be489c7?w=800&h=400&fit=crop",
    createdAt: "2026-05-15",
    updatedAt: "2026-06-18",
    readTime: 12,
  },
  {
    id: 3,
    slug: "nextjs-image-optimization",
    title: "Image Optimization in Next.js: Best Practices",
    body: `Images are often the largest assets on a website. Next.js provides built-in image optimization through the next/image component.

The next/image component automatically serves images in modern formats (WebP, AVIF), prevents layout shift through size reservation, and implements lazy loading for images below the fold.

Key features: automatic format selection, responsive images with srcSet, placeholder blur support, and on-demand optimization preventing unnecessary upfront processing.

Usage: import Image from 'next/image' and use the Image component with required width and height props or fill prop with priority for above-the-fold images.

Best practices: use the priority prop for LCP images, set sizes prop for responsive images, avoid mixing layout="fill" with dimensions, and use local images where possible for performance.`,
    excerpt: "Learn how to optimize images for maximum performance with next/image",
    author: "Maria Garcia",
    authorBio: "Frontend architect with expertise in web optimization",
    category: "performance",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    createdAt: "2026-05-01",
    updatedAt: "2026-06-17",
    readTime: 10,
  },
  {
    id: 4,
    slug: "dynamic-seo-metadata",
    title: "Dynamic SEO and Structured Data in Next.js",
    body: `SEO in modern web applications requires dynamic metadata that changes based on page content.

Next.js provides the Metadata API for managing meta tags, Open Graph tags, and Twitter cards programmatically.

For dynamic pages fetching data (like blog posts or product pages), generate metadata in the generateMetadata function based on URL parameters.

JSON-LD structured data helps search engines understand content context. Use schema.org types like BlogPosting, Product, Organization, and Person.

Implement canonical URLs, breadcrumb schemas, and FAQ schemas where applicable. Combine Metadata API with JSON-LD for comprehensive SEO coverage.`,
    excerpt: "Implement dynamic SEO and structured data for better search visibility",
    author: "James Wilson",
    authorBio: "SEO specialist and Next.js developer",
    category: "seo",
    image: "https://images.unsplash.com/photo-1551434678-e076c8e84f40?w=800&h=400&fit=crop",
    createdAt: "2026-04-20",
    updatedAt: "2026-06-16",
    readTime: 9,
  },
  {
    id: 5,
    slug: "building-scalable-react-apps",
    title: "Building Scalable React Applications",
    body: `Scalability in React applications requires careful architecture and state management decisions.

Component composition is key: break complex UIs into smaller, reusable components. Each component should have a single responsibility.

State management: use React Context for simple cases, Zustand or Jotai for more complex needs, or Next.js Server Components for server state.

Code splitting: use dynamic imports to load components only when needed, reducing initial bundle size.

Performance monitoring: use React Profiler, Lighthouse, and real user monitoring to identify bottlenecks.

Testing: implement unit tests for components, integration tests for features, and E2E tests for critical user flows.`,
    excerpt: "Learn architectural patterns and best practices for scalable React apps",
    author: "Emma Thompson",
    authorBio: "React specialist and architecture consultant",
    category: "technology",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
    createdAt: "2026-04-10",
    updatedAt: "2026-06-15",
    readTime: 15,
  },
];

// Mock Products (from Fake Store API structure)
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Wireless Bluetooth Headphones",
    price: 79.99,
    description: "High-quality wireless headphones with active noise cancellation and 30-hour battery life.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    rating: { rate: 4.5, count: 128 },
    inStock: true,
    sku: "WBH-001",
  },
  {
    id: 2,
    title: "Premium Mechanical Keyboard",
    price: 159.99,
    description: "85% mechanical keyboard with RGB lighting and custom switches.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1587829191301-4ac8346ccca9?w=500&h=500&fit=crop",
    rating: { rate: 4.8, count: 256 },
    inStock: true,
    sku: "PMK-001",
  },
  {
    id: 3,
    title: "USB-C Charging Cable",
    price: 19.99,
    description: "Fast charging USB-C cable compatible with most modern devices.",
    category: "accessories",
    image: "https://images.unsplash.com/photo-1598986646514-d5f8d4ddea14?w=500&h=500&fit=crop",
    rating: { rate: 4.2, count: 512 },
    inStock: true,
    sku: "UCC-001",
  },
  {
    id: 4,
    title: "4K Webcam",
    price: 199.99,
    description: "Professional 4K webcam with auto-focus and built-in microphone.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
    rating: { rate: 4.6, count: 89 },
    inStock: false,
    sku: "WC4K-001",
  },
  {
    id: 5,
    title: "Laptop Stand",
    price: 49.99,
    description: "Adjustable aluminum laptop stand for improved ergonomics.",
    category: "accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    rating: { rate: 4.7, count: 342 },
    inStock: true,
    sku: "LS-001",
  },
  {
    id: 6,
    title: "Wireless Mouse",
    price: 39.99,
    description: "Ergonomic wireless mouse with precision tracking and long battery life.",
    category: "accessories",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    rating: { rate: 4.3, count: 456 },
    inStock: true,
    sku: "WM-001",
  },
];

// Mock user session (for demonstration)
export const MOCK_USER_SESSION = {
  id: "user-001",
  name: "John Doe",
  email: "john@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
};

// Mock user orders
export const MOCK_USER_ORDERS = [
  {
    id: "ORD-001",
    date: "2026-06-15",
    items: [
      { productId: 1, quantity: 1, product: MOCK_PRODUCTS[0] },
      { productId: 3, quantity: 2, product: MOCK_PRODUCTS[2] },
    ],
    total: 119.97,
    status: "delivered" as const,
  },
  {
    id: "ORD-002",
    date: "2026-06-10",
    items: [{ productId: 2, quantity: 1, product: MOCK_PRODUCTS[1] }],
    total: 159.99,
    status: "shipped" as const,
  },
];

// Mock Comments
export const MOCK_COMMENTS = [
  {
    id: 1,
    postId: 1,
    author: "Alice Johnson",
    email: "alice@example.com",
    text: "Great explanation of SSR vs SSG! This really helped me understand the differences.",
    createdAt: "2026-06-19",
  },
  {
    id: 2,
    postId: 1,
    author: "Bob Smith",
    email: "bob@example.com",
    text: "ISR is a game-changer for our blog. Thanks for the comprehensive guide!",
    createdAt: "2026-06-18",
  },
  {
    id: 3,
    postId: 2,
    author: "Carol White",
    email: "carol@example.com",
    text: "The Core Web Vitals section was exactly what I needed. Very detailed!",
    createdAt: "2026-06-17",
  },
];
