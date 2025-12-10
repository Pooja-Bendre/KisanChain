import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language } from './translations';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  image: string;
  farmer: string;
  location: string;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
}

export interface UserState {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  provider: 'email' | 'google';
  role?: 'farmer' | 'buyer' | 'admin';
  creditScore?: number;
  verified?: boolean;
}

interface AppState {
  // User
  user: UserState | null;
  setUser: (user: UserState | null) => void;
  
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  
  // Wallet
  wallet: WalletState;
  connectWallet: () => void;
  disconnectWallet: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  
  // UI
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // User
      user: null,
      setUser: (user) => set({ user }),
      
      // Language
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      
      // Wallet
      wallet: {
        isConnected: false,
        address: null,
      },
      connectWallet: () => set({
        wallet: {
          isConnected: true,
          address: '0x742d35Cc6634C0532925a3b844Bc9e7595d9c2d',
        },
      }),
      disconnectWallet: () => set({
        wallet: {
          isConnected: false,
          address: null,
        },
      }),
      
      // Cart
      cart: [],
      addToCart: (item) => set((state) => {
        const existing = state.cart.find((i) => i.id === item.id);
        if (existing) {
          return {
            cart: state.cart.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
            ),
          };
        }
        return { cart: [...state.cart, item] };
      }),
      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((i) => i.id !== id),
      })),
      updateCartQuantity: (id, quantity) => set((state) => ({
        cart: state.cart.map((i) =>
          i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
        ),
      })),
      clearCart: () => set({ cart: [] }),
      
      // UI
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isMobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
    }),
    {
      name: 'kisanchain-storage',
      partialize: (state) => ({
        user: state.user,
        language: state.language,
        cart: state.cart,
        wallet: state.wallet,
      }),
    }
  )
);

// Helper functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const truncateAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatDate = (date: Date | string): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
