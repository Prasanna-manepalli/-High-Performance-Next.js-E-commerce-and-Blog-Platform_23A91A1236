export const formatCurrency = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};

export const truncateText = (text: string, length: number): string => {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
};

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export const parseISO = (dateString: string): Date => {
  return new Date(dateString);
};

export const getTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals: { [key: string]: number } = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  };

  for (const [name, secondsInInterval] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInInterval);
    if (interval >= 1) {
      return interval === 1 ? `${interval} ${name} ago` : `${interval} ${name}s ago`;
    }
  }

  return "just now";
};

// JSON-LD Schema Generators
export const generateBlogPostSchema = (
  post: {
    title: string;
    body: string;
    author: string;
    createdAt: string;
    updatedAt: string;
    image?: string;
  },
  url: string
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.body.substring(0, 160),
    image: post.image || "",
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    url,
  };
};

export const generateProductSchema = (
  product: {
    title: string;
    description: string;
    price: number;
    image: string;
    rating?: { rate: number; count: number };
    sku?: string;
  },
  url: string
) => {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.image,
    sku: product.sku || "",
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
    },
    ...(product.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating.rate,
        reviewCount: product.rating.count,
      },
    }),
    url,
  };
};

export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "E-commerce & Blog Platform",
    description: "High-performance e-commerce and blog platform",
    logo: "https://via.placeholder.com/250x100",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    sameAs: [
      "https://twitter.com",
      "https://facebook.com",
      "https://linkedin.com",
    ],
  };
};

export const generateBreadcrumbSchema = (
  items: { name: string; url: string }[]
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

export const cn = (...classes: (string | false | undefined)[]): string => {
  return classes.filter(Boolean).join(" ");
};
