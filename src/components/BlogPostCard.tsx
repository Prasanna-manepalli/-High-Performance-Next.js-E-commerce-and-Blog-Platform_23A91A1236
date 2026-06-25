import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/types";
import { formatDate, truncateText } from "@/lib/utils";
import { Calendar, User, BookOpen } from "lucide-react";

interface BlogPostCardProps {
  post: BlogPost;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group cursor-pointer h-full flex flex-col">
        {/* Featured Image */}
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              priority={false}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
              <BookOpen size={48} className="text-white opacity-50" />
            </div>
          )}
        </div>

        {/* Post Details */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Category Badge */}
          <div className="mb-2">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-gray-800 line-clamp-2 mb-2 group-hover:text-blue-600 transition">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
            {truncateText(post.excerpt, 100)}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{formatDate(post.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen size={14} />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
