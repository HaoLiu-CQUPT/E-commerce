import { create } from 'zustand';
import { Product, FilterParams, CartItem } from '../types';

interface StoreState {
  // 商品列表
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  
  // 筛选条件
  filters: FilterParams;
  
  // 购物车
  cartItems: CartItem[];
  cartVisible: boolean;
  
  // Actions
  setProducts: (products: Product[]) => void;
  setFilteredProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: Partial<FilterParams>) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setCartVisible: (visible: boolean) => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  products: [],
  filteredProducts: [],
  loading: false,
  filters: {
    page: 1,
    pageSize: 12,
    sortBy: 'default',
  },
  cartItems: [],
  cartVisible: false,

  setProducts: (products) => set({ products }),
  
  setFilteredProducts: (filteredProducts) => set({ filteredProducts }),
  
  setLoading: (loading) => set({ loading }),
  
  setFilters: (newFilters) => 
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  
  addToCart: (product, quantity = 1) => {
    const { cartItems } = get();
    const spec = product.selectedSpec || product.specs?.[0];
    const itemId = `${product.id}-${spec?.id || 'default'}`;
    
    const existingItem = cartItems.find((item) => item.id === itemId);
    
    if (existingItem) {
      set({
        cartItems: cartItems.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      });
    } else {
      const newItem: CartItem = {
        id: itemId,
        productId: product.id,
        productName: product.name,
        image: product.image,
        price: spec?.price || product.price,
        quantity,
        spec,
      };
      set({ cartItems: [...cartItems, newItem] });
    }
  },
  
  removeFromCart: (itemId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== itemId),
    })),
  
  updateCartQuantity: (itemId, quantity) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ),
    })),
  
  clearCart: () => set({ cartItems: [] }),
  
  setCartVisible: (cartVisible) => set({ cartVisible }),
  
  getCartTotal: () => {
    const { cartItems } = get();
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  },
  
  getCartCount: () => {
    const { cartItems } = get();
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  },
}));


