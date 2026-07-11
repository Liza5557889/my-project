    import { create } from 'zustand';
    import { persist } from 'zustand/middleware';

    interface User {
    id: number;
    email: string;
    role: 'guest' | 'user' | 'admin';
    }

    interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: () => boolean;
    isAdmin: () => boolean;
    }

    export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
        user: null,
        token: null,
        isLoading: false,

        login: async (email, password) => {
            set({ isLoading: true });
            try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Ошибка входа');
            }

            const data = await response.json();
            set({ user: data.user, token: data.token, isLoading: false });
            } catch (error) {
            set({ isLoading: false });
            throw error;
            }
        },

        register: async (email, password) => {
            set({ isLoading: true });
            try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Ошибка регистрации');
            }

            const data = await response.json();
            set({ user: data.user, token: data.token, isLoading: false });
            } catch (error) {
            set({ isLoading: false });
            throw error;
            }
        },

        logout: () => {
            set({ user: null, token: null });
            localStorage.removeItem('auth-storage');
        },

        isAuthenticated: () => get().user !== null,

        isAdmin: () => get().user?.role === 'admin'
        }),
        {
        name: 'auth-storage' 
        }
    )
    );