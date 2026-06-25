import { create } from "zustand";
import { Cart, CartItem, Product } from "@/types";
import { MOCK_PRODUCTS } from "./mockData";

interface CartStore {
  cart: Cart;
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

const calculateCartTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => {
    const product = MOCK_PRODUCTS.find((p) => p.id === item.productId);
    return total + (product?.price || 0) * item.quantity;
  }, 0);
};

const calculateItemCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const useCartStore = create<CartStore>((set, get) => {
  // Load cart from localStorage on initialization
  const loadedCart =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("cart") || '{"items":[],"total":0,"itemCount":0}')
      : { items: [], total: 0, itemCount: 0 };

  return {
    cart: loadedCart,
    
    addItem: (product: Product, quantity: number) => {
      set((state) => {
        const existingItem = state.cart.items.find(
          (item) => item.productId === product.id
        );

        let newItems: CartItem[];
        if (existingItem) {
          newItems = state.cart.items.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          newItems = [...state.cart.items, { productId: product.id, quantity }];
        }

        const total = calculateCartTotal(newItems);
        const itemCount = calculateItemCount(newItems);
        const newCart = { items: newItems, total, itemCount };

        if (typeof window !== "undefined") {
          localStorage.setItem("cart", JSON.stringify(newCart));
        }

        return { cart: newCart };
      });
    },

    removeItem: (productId: number) => {
      set((state) => {
        const newItems = state.cart.items.filter(
          (item) => item.productId !== productId
        );
        const total = calculateCartTotal(newItems);
        const itemCount = calculateItemCount(newItems);
        const newCart = { items: newItems, total, itemCount };

        if (typeof window !== "undefined") {
          localStorage.setItem("cart", JSON.stringify(newCart));
        }

        return { cart: newCart };
      });
    },

    updateQuantity: (productId: number, quantity: number) => {
      if (quantity <= 0) {
        get().removeItem(productId);
        return;
      }

      set((state) => {
        const newItems = state.cart.items.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        );
        const total = calculateCartTotal(newItems);
        const itemCount = calculateItemCount(newItems);
        const newCart = { items: newItems, total, itemCount };

        if (typeof window !== "undefined") {
          localStorage.setItem("cart", JSON.stringify(newCart));
        }

        return { cart: newCart };
      });
    },

    clearCart: () => {
      const newCart = { items: [], total: 0, itemCount: 0 };
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(newCart));
      }
      set({ cart: newCart });
    },

    getCartTotal: () => {
      return get().cart.total;
    },
  };
});
