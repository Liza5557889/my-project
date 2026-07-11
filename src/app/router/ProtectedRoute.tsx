    import { Navigate } from 'react-router-dom';
    import { useAuthStore } from '../store/authStore';

    export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const isAuthenticated = useAuthStore(state => state.isAuthenticated);

    if (!isAuthenticated()) {
        return <Navigate to="/auth/login" replace />;
    }

    return children;
    };