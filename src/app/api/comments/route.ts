import { NextRequest, NextResponse } from "next/server";
import { addComment, getCommentsByPostId } from "@/lib/dataFetching";
import { z } from "zod";

// Validation schema for comment submission
const CommentSchema = z.object({
  postId: z.number().min(1),
  author: z.string().min(1).max(100),
  email: z.string().email(),
  text: z.string().min(1).max(1000),
});

// GET /api/comments - Fetch comments for a specific post (CSR Endpoint)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const postId = searchParams.get("postId");

    if (!postId) {
      return NextResponse.json(
        { error: "Missing postId parameter" },
        { status: 400 }
      );
    }

    const comments = await getCommentsByPostId(parseInt(postId));
    return NextResponse.json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json(
      { error: "Failed to fetch comments" },
      { status: 500 }
    );
  }
}

// POST /api/comments - Submit a new comment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = CommentSchema.parse(body);

    // Add comment to mock data
    const newComment = await addComment(
      validatedData.postId,
      validatedData.author,
      validatedData.email,
      validatedData.text
    );

    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Error creating comment:", error);
    return NextResponse.json(
      { error: "Failed to create comment" },
      { status: 500 }
    );
  }
}

// OPTIONS /api/comments - CORS support (if needed)
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Methods": "GET, POST",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
