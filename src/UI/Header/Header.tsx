    import styles from './Header.module.scss';

    interface HeaderProps {
    cartCount?: number;
    }

    export const Header = ({ cartCount = 0 }: HeaderProps) => {
    return (
        <header className={styles.header}>
        <div className={styles.logo}>🛒 Мой магазин</div>
        <nav className={styles.nav}>
            <a href="#">Главная</a>
            <a href="#">Каталог</a>
            <a href="#">О нас</a>
            <a href="#" className={styles.cart}>
            🛒 Корзина ({cartCount})
            </a>
        </nav>
        </header>
    );
    };