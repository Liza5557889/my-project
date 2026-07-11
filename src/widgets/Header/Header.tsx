import { Link } from 'react-router-dom';
import styles from './Header.module.scss';

interface HeaderProps {
  cartCount?: number;
}

export const Header = ({ cartCount = 0 }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        🛒 Мой магазин
      </Link>
      <nav className={styles.nav}>
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/">О нас</Link>
        <Link to="/cart" className={styles.cart}>
          🛒 Корзина ({cartCount})
        </Link>
      </nav>
    </header>
  );
};