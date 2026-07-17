    import { Link } from 'react-router-dom';
    import { useAuthStore } from '../../app/store/authStore';
    import { useCartStore } from '../../app/store/cartStore';
    import styles from './Header.module.scss';

    export const Header = () => {
    const { user, isAuthenticated, logout } = useAuthStore();
    // 👇 Подписываемся на массив items (при изменении — компонент перерисовывается)
    const items = useCartStore((state) => state.items);
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className={styles.header}>
        <Link to="/" className={styles.logo}>
            🛒 Мой магазин
        </Link>

        <nav className={styles.nav}>
            <Link to="/">Главная</Link>
            <Link to="/catalog">Каталог</Link>
            <Link to="/cart" className={styles.cart}>
            🛒 Корзина ({totalItems})
            </Link>

            {isAuthenticated() ? (
            <>
                <span className={styles.userEmail}>{user?.email}</span>
                <Link to="/profile" className={styles.authLink}>Профиль</Link>
                <button onClick={logout} className={styles.logoutBtn}>
                Выйти
                </button>
            </>
            ) : (
            <>
                <Link to="/auth/login" className={styles.authLink}>Вход</Link>
                <Link to="/auth/register" className={styles.authLink}>Регистрация</Link>
            </>
            )}
        </nav>
        </header>
    );
    };