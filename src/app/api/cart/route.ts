import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getProductById } from "@/lib/dataFetching";

// Validation schemas for cart operations
const AddToCartSchema = z.object({
  productId: z.number().min(1),
  quantity: z.number().min(1).max(100),
});

const UpdateCartSchema = z.object({
  productId: z.number().min(1),
  quantity: z.number().min(0).max(100),
});

const RemoveFromCartSchema = z.object({
  productId: z.number().min(1),
});

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = AddToCartSchema.parse(body);

    // Validate product exists
    const product = await getProductById(validatedData.productId);
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Simulate adding to cart
    return NextResponse.json(
      {
        success: true,
        message: "Item added to cart",
        product,
        quantity: validatedData.quantity,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Error adding to cart:", error);
    return NextResponse.json(
      { error: "Failed to add item to cart" },
      { status: 500 }
    );
  }
}

// PUT /api/cart - Update cart item quantity
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = UpdateCartSchema.parse(body);

    if (validatedData.quantity === 0) {
      // Remove item
      return NextResponse.json({
        success: true,
        message: "Item removed from cart",
      });
    }

    const product = await getProductById(validatedData.productId);
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Cart updated",
      quantity: validatedData.quantity,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Error updating cart:", error);
    return NextResponse.json(
      { error: "Failed to update cart" },
      { status: 500 }
    );
  }
}

// DELETE /api/cart - Remove item from cart
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json(
        { error: "Missing productId parameter" },
        { status: 400 }
      );
    }

    const validatedData = RemoveFromCartSchema.parse({
      productId: parseInt(productId),
    });

    return NextResponse.json({
      success: true,
      message: "Item removed from cart",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Error removing from cart:", error);
    return NextResponse.json(
      { error: "Failed to remove item from cart" },
      { status: 500 }
    );
  }
}

// OPTIONS /api/cart - CORS support
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Methods": "POST, PUT, DELETE",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
