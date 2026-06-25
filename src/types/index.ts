// Blog Types
export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  body: string;
  excerpt: string;
  author: string;
  authorBio: string;
  category: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  readTime: number;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  postCount?: number;
}

export interface BlogComment {
  id: number;
  postId: number;
  author: string;
  email: string;
  text: string;
  createdAt: string;
}

// E-commerce Types
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
  inStock?: boolean;
  sku?: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
  product?: Product;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface UserDashboard {
  user: User;
  recentOrders: Order[];
  wishlist: Product[];
  accountInfo: {
    joinDate: string;
    totalOrders: number;
    totalSpent: number;
  };
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
