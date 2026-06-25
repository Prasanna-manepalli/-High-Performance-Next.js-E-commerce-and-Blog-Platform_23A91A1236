import { getAllBlogPosts, getAllProducts, getBlogCategories } from "@/lib/dataFetching";
import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const products = await getAllProducts();
  const posts = await getAllBlogPosts();
  const categories = await getBlogCategories();

  const pages = [
    "",
    "about",
    "shop",
    "blog",
    "login",
    "dashboard",
    "search",
  ];

  const urls = pages
    .map((path) => {
      const loc = `${baseUrl}/${path}`.replace(/\/\/$/, "");
      return `  <url><loc>${loc}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
    })
    .join("\n");

  const productUrls = products
    .map((product) => {
      return `  <url><loc>${baseUrl}/product/${product.id}</loc><changefreq>hourly</changefreq><priority>0.9</priority></url>`;
    })
    .join("\n");

  const postUrls = posts
    .map((post) => {
      return `  <url><loc>${baseUrl}/blog/${post.slug}</loc><changefreq>hourly</changefreq><priority>0.9</priority></url>`;
    })
    .join("\n");

  const categoryUrls = categories
    .map((category) => {
      return `  <url><loc>${baseUrl}/blog/category/${category.slug}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`;
    })
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
${productUrls}
${postUrls}
${categoryUrls}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
