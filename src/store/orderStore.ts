import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, CartItem, Address } from '../types';

interface OrderStore {
  orders: Order[];
  addOrder: (items: CartItem[], subtotal: number, shipping: number, tax: number, total: number, address: Address, paymentMethod: string) => void;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],

      addOrder: (items, subtotal, shipping, tax, total, address, paymentMethod) => {
        const newOrder: Order = {
          id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          items: [...items],
          subtotal,
          shipping,
          tax,
          total,
          status: 'processing',
          createdAt: new Date().toISOString(),
          shippingAddress: address,
          paymentMethod,
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));
      },

      clearOrders: () => set({ orders: [] }),
    }),
    { name: 'order-storage' }
  )
);
