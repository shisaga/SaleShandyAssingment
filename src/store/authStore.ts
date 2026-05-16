import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const mockUsers: (User & { password: string })[] = [
  { id: 'u1', name: 'Alex Johnson', email: 'alex@example.com', password: 'password123', avatar: 'AJ' },
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email, password) => {
        await new Promise(r => setTimeout(r, 800));
        const found = mockUsers.find(u => u.email === email && u.password === password);
        if (found) {
          const user: User = {
            id: found.id,
            name: found.name,
            email: found.email,
            avatar: found.avatar,
          };
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },

      signup: async (name, email, password) => {
        await new Promise(r => setTimeout(r, 800));
        const exists = mockUsers.find(u => u.email === email);
        if (exists) return false;
        const newUser: User & { password: string } = {
          id: `u${Date.now()}`,
          name,
          email,
          password,
          avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
        };
        mockUsers.push(newUser);
        const user: User = {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          avatar: newUser.avatar,
        };
        set({ user, isAuthenticated: true });
        return true;
      },

      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
);
