    import { Link } from 'react-router-dom';
    import { Button } from '../../UI/Button/Button';
    import styles from './Home.module.scss';

    export const Home = () => {
    return (
        <div className={styles.home}>
        {/* Баннер / Герой-секция */}
        <section className={styles.hero}>
            <div className={styles.heroContent}>
            <h1>🔥 Скидки до 50% на электронику!</h1>
            <p>Лучшие товары по лучшим ценам. Успейте купить!</p>
            <Link to="/catalog">
                <Button variant="primary">Перейти в каталог</Button>
            </Link>
            </div>
        </section>

        {/* Категории */}
        <section className={styles.categories}>
            <h2>Категории товаров</h2>
            <div className={styles.categoryGrid}>
            <Link to="/catalog" className={styles.categoryCard}>
                <span className={styles.icon}>📱</span>
                <span>Смартфоны</span>
            </Link>
            <Link to="/catalog" className={styles.categoryCard}>
                <span className={styles.icon}>💻</span>
                <span>Ноутбуки</span>
            </Link>
            <Link to="/catalog" className={styles.categoryCard}>
                <span className={styles.icon}>🎧</span>
                <span>Наушники</span>
            </Link>
            <Link to="/catalog" className={styles.categoryCard}>
                <span className={styles.icon}>⌚</span>
                <span>Часы</span>
            </Link>
            </div>
        </section>

        {/* Преимущества */}
        <section className={styles.features}>
            <h2>Почему выбирают нас</h2>
            <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
                <span className={styles.icon}>🚚</span>
                <h3>Бесплатная доставка</h3>
                <p>При заказе от 5000 ₽</p>
            </div>
            <div className={styles.featureCard}>
                <span className={styles.icon}>🛡️</span>
                <h3>Гарантия качества</h3>
                <p>Официальная гарантия на все товары</p>
            </div>
            <div className={styles.featureCard}>
                <span className={styles.icon}>💳</span>
                <h3>Удобная оплата</h3>
                <p>Картой, переводом, в рассрочку</p>
            </div>
            <div className={styles.featureCard}>
                <span className={styles.icon}>🔧</span>
                <h3>Поддержка 24/7</h3>
                <p>Всегда готовы помочь</p>
            </div>
            </div>
        </section>

        {/* Призыв к действию */}
        <section className={styles.cta}>
            <h2>Готовы сделать заказ?</h2>
            <p>Перейдите в каталог и выберите товары</p>
            <Link to="/catalog">
            <Button variant="primary">В каталог →</Button>
            </Link>
        </section>
        </div>
    );
    };