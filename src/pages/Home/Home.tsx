    import { Link } from 'react-router-dom';
    import { Button } from '../../UI/Button/Button';
    import styles from './Home.module.scss';

    export const Home = () => {
    return (
        <div className={styles.home}>
        {/* Баннер с фоновой картинкой */}
        <section className={styles.hero}>
            <div className={styles.heroContent}>
            <h1>Новинки Apple уже здесь!</h1>
            <p>Оригинальная техника с официальной гарантией</p>
            <Link to="/catalog">
                <Button variant="primary">Перейти в каталог</Button>
            </Link>
            </div>
        </section>

        {/* Категории */}
        <section className={styles.categories}>
            <h2>Категории товаров</h2>
            <div className={styles.categoryGrid}>
            <Link to="/catalog?category=iphone" className={styles.categoryCard}>
                <img
                src="https://static.re-store.ru/upload/resize_cache/iblock/79b/1120_560_140cd750bba9870f18aada2478b24840a/2v9d0u72uu4m3f8a7t9t27i7lefiyq3e.jpg"
                alt="iPhone"
                className={styles.categoryImage}
                />
                <span>iPhone</span>
            </Link>
            <Link to="/catalog?category=ipad" className={styles.categoryCard}>
                <img
                src="https://static.re-store.ru/upload/resize_cache/iblock/614/1120_560_140cd750bba9870f18aada2478b24840a/ek51cwddeqi55ih5542nn7bstui8vrxj.jpg"
                alt="iPad"
                className={styles.categoryImage}
                />
                <span>iPad</span>
            </Link>
            <Link to="/catalog?category=mac" className={styles.categoryCard}>
                <img
                src="https://static.re-store.ru/upload/resize_cache/iblock/5dd/1120_560_140cd750bba9870f18aada2478b24840a/xharninn25u1ipn5c30ltu0zkkdr21ov.jpg"
                alt="Mac"
                className={styles.categoryImage}
                />
                <span>Mac</span>
            </Link>
            <Link to="/catalog?category=airpods" className={styles.categoryCard}>
                <img
                src="https://static.re-store.ru/upload/resize_cache/iblock/f62/1120_560_140cd750bba9870f18aada2478b24840a/cp3s8nbemzr13y0riqgtea2hlouzlh3n.jpg"
                alt="AirPods"
                className={styles.categoryImage}
                />
                <span>AirPods</span>
            </Link>
            <Link to="/catalog?category=watch" className={styles.categoryCard}>
                <img
                src="https://avatars.mds.yandex.net/i?id=1f0bd8f93c6613f1853685c9d8ff4fa935f56631-4570726-images-thumbs&n=13"
                alt="Watch"
                className={styles.categoryImage}
                />
                <span>Watch</span>
            </Link>
            <Link to="/catalog?category=accessories" className={styles.categoryCard}>
                <img
                src="https://static.re-store.ru/upload/resize_cache/iblock/3a8/1120_560_140cd750bba9870f18aada2478b24840a/d335cnuedev161kksk323n6fqb6segao.jpg"
                alt="Аксессуары"
                className={styles.categoryImage}
                />
                <span>Аксессуары</span>
            </Link>
            </div>
        </section>

        {/* Преимущества */}
        <section className={styles.features}>
            <h2>Почему выбирают нас</h2>
            <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
                <h3>Оригинальная техника</h3>
                <p>Только сертифицированные устройства</p>
            </div>
            <div className={styles.featureCard}>
                <h3>Официальная гарантия</h3>
                <p>Гарантия от Apple на все товары</p>
            </div>
            <div className={styles.featureCard}>
                <h3>Бесплатная доставка</h3>
                <p>При заказе от 5000 ₽</p>
            </div>
            <div className={styles.featureCard}>
                <h3>Поддержка 24/7</h3>
                <p>Всегда готовы помочь</p>
            </div>
            </div>
        </section>

        {/* Призыв к действию */}
        <section className={styles.cta}>
            <div className={styles.ctaContent}>
            <h2>Готовы обновить свой гаджет?</h2>
            <p>Выберите технику Apple в нашем каталоге</p>
            <Link to="/catalog">
                <Button variant="primary">В каталог</Button>
            </Link>
            </div>
        </section>
        </div>
    );
    };