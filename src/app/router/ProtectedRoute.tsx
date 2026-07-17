    import type { ReactNode } from 'react';
    import { Navigate } from 'react-router-dom';
    import { useAuthStore } from '../store/authStore';

    export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const isAuthenticated = useAuthStore(state => state.isAuthenticated);

    if (!isAuthenticated()) {
        return <Navigate to="/auth/login" replace />;
    }

    return children;
    };