    import { createBrowserRouter } from 'react-router-dom';
    import { Home } from '../../pages/Home/Home';
    import { Catalog } from '../../pages/Catalog/Catalog';
    import { Cart } from '../../pages/Cart/Cart';  
    import { Login } from '../../pages/Login/Login';
    import { Register } from '../../pages/Register/Register';
    import { Profile } from '../../pages/Profile/Profile';
    import { MainLayout } from '../../layouts/MainLayout/MainLayout';
    import { AuthLayout } from '../../layouts/AuthLayout/AuthLayout';
    import { ProtectedRoute } from './ProtectedRoute';

    export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
        { index: true, element: <Home /> },
        { path: 'catalog', element: <Catalog /> },
        { path: 'cart', element: <Cart /> },  
        { 
            path: 'profile', 
            element: <ProtectedRoute><Profile /></ProtectedRoute> 
        }
        ]
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
        { path: 'login', element: <Login /> },
        { path: 'register', element: <Register /> }
        ]
    }
    ]);