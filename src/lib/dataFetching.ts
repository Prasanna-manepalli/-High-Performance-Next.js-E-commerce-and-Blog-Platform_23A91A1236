import { BlogPost, BlogCategory, Product, BlogComment } from "@/types";
import {
  MOCK_BLOG_POSTS,
  BLOG_CATEGORIES,
  MOCK_PRODUCTS,
  MOCK_COMMENTS,
  MOCK_USER_ORDERS,
  MOCK_USER_SESSION,
} from "./mockData";

// Blog Data Fetching Functions
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_BLOG_POSTS.find((post) => post.slug === slug) || null;
}

export async function getBlogPostsByCategory(
  category: string
): Promise<BlogPost[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_BLOG_POSTS.filter((post) => post.category === category);
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return BLOG_CATEGORIES;
}

export async function getBlogCategoryBySlug(
  slug: string
): Promise<BlogCategory | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return BLOG_CATEGORIES.find((cat) => cat.slug === slug) || null;
}

export async function getRelatedBlogPosts(postId: number): Promise<BlogPost[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const post = MOCK_BLOG_POSTS.find((p) => p.id === postId);
  if (!post) return [];
  return MOCK_BLOG_POSTS.filter(
    (p) => p.category === post.category && p.id !== postId
  ).slice(0, 3);
}

export async function searchBlogPosts(query: string): Promise<BlogPost[]> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const lowerQuery = query.toLowerCase();
  return MOCK_BLOG_POSTS.filter(
    (post) =>
      post.title.toLowerCase().includes(lowerQuery) ||
      post.body.toLowerCase().includes(lowerQuery) ||
      post.excerpt.toLowerCase().includes(lowerQuery)
  );
}

// Product Data Fetching Functions
export async function getAllProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_PRODUCTS;
}

export async function getProductById(id: number): Promise<Product | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_PRODUCTS.find((product) => product.id === id) || null;
}

export async function getProductsByCategory(
  category: string
): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_PRODUCTS.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase()
  );
}

export async function searchProducts(query: string): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const lowerQuery = query.toLowerCase();
  return MOCK_PRODUCTS.filter(
    (product) =>
      product.title.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery)
  );
}

export async function getRelatedProducts(productId: number): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const product = MOCK_PRODUCTS.find((p) => p.id === productId);
  if (!product) return [];
  return MOCK_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== productId
  ).slice(0, 4);
}

// Comment Functions
export async function getCommentsByPostId(postId: number): Promise<BlogComment[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return MOCK_COMMENTS.filter((comment) => comment.postId === postId);
}

export async function addComment(
  postId: number,
  author: string,
  email: string,
  text: string
): Promise<BlogComment> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const newComment: BlogComment = {
    id: MOCK_COMMENTS.length + 1,
    postId,
    author,
    email,
    text,
    createdAt: new Date().toISOString().split("T")[0],
  };
  MOCK_COMMENTS.push(newComment);
  return newComment;
}

export async function getUserDashboard(): Promise<{
  user: { id: string; name: string; email: string; avatar?: string };
  recentOrders: any[];
  wishlist: Product[];
  accountInfo: {
    joinDate: string;
    totalOrders: number;
    totalSpent: number;
  };
}> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const totalSpent = MOCK_USER_ORDERS.reduce((sum, order) => sum + order.total, 0);
  return {
    user: MOCK_USER_SESSION,
    recentOrders: MOCK_USER_ORDERS,
    wishlist: MOCK_PRODUCTS.slice(0, 2),
    accountInfo: {
      joinDate: "2025-01-15",
      totalOrders: MOCK_USER_ORDERS.length,
      totalSpent,
    },
  };
}

// Product Search with suggestions
export async function getSearchSuggestions(query: string): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  if (!query || query.length < 2) return [];

  const lowerQuery = query.toLowerCase();
  const titles = MOCK_PRODUCTS.map((p) => p.title.toLowerCase());
  const postTitles = MOCK_BLOG_POSTS.map((p) => p.title.toLowerCase());

  const allTitles = [...new Set([...titles, ...postTitles])];
  return allTitles
    .filter((title) => title.includes(lowerQuery))
    .slice(0, 5);
}
