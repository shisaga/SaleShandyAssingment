import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, size?: string, color?: string) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  getTotal: () => number;
  getSubtotal: () => number;
  getItemCount: () => number;
}

const itemKey = (productId: string, size?: string, color?: string) =>
  `${productId}-${size || 'none'}-${color || 'none'}`;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1, size, color) => {
        set(state => {
          const key = itemKey(product.id, size, color);
          const existing = state.items.find(
            i => itemKey(i.product.id, i.selectedSize, i.selectedColor) === key
          );
          if (existing) {
            return {
              items: state.items.map(i =>
                itemKey(i.product.id, i.selectedSize, i.selectedColor) === key
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { product, quantity, selectedSize: size, selectedColor: color }],
          };
        });
      },

      removeItem: (productId, size, color) => {
        const key = itemKey(productId, size, color);
        set(state => ({
          items: state.items.filter(
            i => itemKey(i.product.id, i.selectedSize, i.selectedColor) !== key
          ),
        }));
      },

      updateQuantity: (productId, quantity, size, color) => {
        const key = itemKey(productId, size, color);
        if (quantity <= 0) {
          get().removeItem(productId, size, color);
          return;
        }
        set(state => ({
          items: state.items.map(i =>
            itemKey(i.product.id, i.selectedSize, i.selectedColor) === key
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const shipping = subtotal > 75 ? 0 : 9.99;
        const tax = subtotal * 0.08;
        return subtotal + shipping + tax;
      },

      getItemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'cart-storage' }
  )
);
