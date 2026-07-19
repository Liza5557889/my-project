    import { Navigate } from 'react-router-dom';
    import { useAuthStore } from '../store/authStore';

    export const AdminRoute = ({ children }: { children: JSX.Element }) => {
    const isAdmin = useAuthStore((state) => state.isAdmin);

    if (!isAdmin()) {
        return <Navigate to="/" replace />;
    }

    return children;
    };