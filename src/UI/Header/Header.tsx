import { Link } from 'react-router-dom';
import { useAuthStore } from '../../app/store/authStore';
import { useCartStore } from '../../app/store/cartStore';
import styles from './Header.module.scss';
import logo from '../../assets/icons8-ос-mac-64.png';

export const Header = () => {
    const { user, isAuthenticated, logout, isAdmin } = useAuthStore(); 
    const items = useCartStore((state) => state.items);
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className={styles.header}>
        <div className={styles.container}>
            <Link to="/" className={styles.logo}>
            <img src={logo} alt="Apple" className={styles.appleIcon} />
            <span className={styles.logoText}>TechApple</span>
            </Link>

            <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>Главная</Link>
            <Link to="/catalog" className={styles.navLink}>Каталог</Link>
            <Link to="/cart" className={styles.cartLink}>
                Корзина ({totalItems})
            </Link>

            {/* 👇 Ссылка на админ-панель (только для админа) */}
            {isAuthenticated() && isAdmin() && (
                <Link to="/admin" className={styles.navLink}>Админ-панель</Link>
            )}

            {isAuthenticated() ? (
                <>
                <span className={styles.userEmail}>{user?.email}</span>
                <Link to="/profile" className={styles.navLink}>Профиль</Link>
                <button onClick={logout} className={styles.logoutBtn}>
                    Выйти
                </button>
                </>
            ) : (
                <>
                <Link to="/auth/login" className={styles.authBtn}>Вход</Link>
                <Link to="/auth/register" className={styles.authBtn}>Регистрация</Link>
                </>
            )}
            </nav>
        </div>
        </header>
    );
};