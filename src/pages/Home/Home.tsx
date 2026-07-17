    import { Link } from 'react-router-dom';
    import { Button } from '../../UI/Button/Button';
    import styles from './Home.module.scss';

    export const Home = () => {
    return (
        <div className={styles.home}>
        {/* Баннер / Герой-секция */}
        <section className={styles.hero}>
            <div className={styles.heroContent}>
            <h1>Скидки до 50% на электронику!</h1>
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
            <Link to="/catalog?category=phones" className={styles.categoryCard}>
                <img
                src="https://avatars.mds.yandex.net/i?id=d9f7088aaa4848683440e84fd5c2b4941c573873-5287388-images-thumbs&n=13"
                alt="Смартфоны"
                className={styles.categoryImage}
                />
                <span>Смартфоны</span>
            </Link>
            <Link to="/catalog?category=laptops" className={styles.categoryCard}>
                <img
                src='https://avatars.mds.yandex.net/i?id=5a3a44c505a2ba7622abc5502942210b60101f87-5351814-images-thumbs&n=13'
                alt="Ноутбуки"
                className={styles.categoryImage}
                />
                <span>Ноутбуки</span>
            </Link>
            <Link to="/catalog?category=headphones" className={styles.categoryCard}>
                <img
                src='https://avatars.mds.yandex.net/i?id=cbde559a7eb42ec511fe45372976d5c7400c82fd-10649741-images-thumbs&n=13'
                alt="Наушники"
                className={styles.categoryImage}
                />
                <span>Наушники</span>
            </Link>
            <Link to="/catalog?category=watches" className={styles.categoryCard}>
                <img
                src='https://avatars.mds.yandex.net/i?id=c74e7de9e3f1fc7717877fd70fc5fadfbac0d661-12614240-images-thumbs&n=13'
                alt="Часы"
                className={styles.categoryImage}
                />
                <span>Часы</span>
            </Link>
            </div>
        </section>

        {/* Преимущества */}
        <section className={styles.features}>
            <h2>Почему выбирают нас</h2>
            <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
                <h3>Бесплатная доставка</h3>
                <p>При заказе от 5000 ₽</p>
            </div>
            <div className={styles.featureCard}>
                <h3>Гарантия качества</h3>
                <p>Официальная гарантия на все товары</p>
            </div>
            <div className={styles.featureCard}>
                <h3>Удобная оплата</h3>
                <p>Картой, переводом, в рассрочку</p>
            </div>
            <div className={styles.featureCard}>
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