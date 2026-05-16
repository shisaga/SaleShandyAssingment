import { create } from 'zustand';
import type { Toast } from '../types';

interface UIStore {
  toasts: Toast[];
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  addToast: (type: Toast['type'], message: string) => void;
  removeToast: (id: string) => void;
  setCartOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
  toasts: [],
  isCartOpen: false,
  isMobileMenuOpen: false,

  addToast: (type, message) => {
    const id = `toast-${Date.now()}`;
    set(state => ({ toasts: [...state.toasts, { id, type, message }] }));
    setTimeout(() => get().removeToast(id), 3500);
  },

  removeToast: (id) => {
    set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
  },

  setCartOpen: (open) => set({ isCartOpen: open }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));
