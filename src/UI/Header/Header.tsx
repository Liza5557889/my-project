    import { Link } from 'react-router-dom';
    import { useAuthStore } from '../../app/store/authStore';
    import styles from './Header.module.scss';

    interface HeaderProps {
    cartCount?: number;
    }

    export const Header = ({ cartCount = 0 }: HeaderProps) => {
    const { user, isAuthenticated, logout } = useAuthStore();

    return (
        <header className={styles.header}>
        <Link to="/" className={styles.logo}>
            🛒 Мой магазин
        </Link>

        <nav className={styles.nav}>
            <Link to="/">Главная</Link>
            <Link to="/catalog">Каталог</Link>
            <Link to="/about">О нас</Link>
            <Link to="/cart" className={styles.cart}>
            🛒 Корзина ({cartCount})
            </Link>

            {/* 👇 Блок авторизации */}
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