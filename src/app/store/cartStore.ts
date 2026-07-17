    import { create } from 'zustand';
    import { persist } from 'zustand/middleware';

    export interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
    }

    interface CartStore {
    items: CartItem[];
    addItem: (product: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    clearCart: () => void;
    getTotalPrice: () => number;
    getTotalItems: () => number;
    }

    export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
        items: [],

        addItem: (product) => {
            const { items } = get();
            const existingItem = items.find(item => item.id === product.id);

            if (existingItem) {
            set({
                items: items.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                )
            });
            } else {
            set({ items: [...items, { ...product, quantity: 1 }] });
            }
        },

        removeItem: (id) => {
            set({ items: get().items.filter(item => item.id !== id) });
        },

        increaseQuantity: (id) => {
            set({
            items: get().items.map(item =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
            });
        },

        decreaseQuantity: (id) => {
            const { items } = get();
            const item = items.find(item => item.id === id);

            if (item && item.quantity <= 1) {
            set({ items: items.filter(i => i.id !== id) });
            } else {
            set({
                items: items.map(item =>
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
            });
            }
        },

        clearCart: () => set({ items: [] }),

        getTotalPrice: () => {
            return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
        },

        getTotalItems: () => {
            return get().items.reduce((total, item) => total + item.quantity, 0);
        }
        }),
        { name: 'cart-storage' }
    )
    );