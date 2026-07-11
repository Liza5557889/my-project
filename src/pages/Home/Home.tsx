    import styles from './Home.module.scss';

    export const Home = () => {
    return (
        <div className={styles.home}>
        <h1>🏠 Добро пожаловать в интернет-магазин!</h1>
        <p>Здесь будет каталог товаров, акции и многое другое.</p>
        </div>
    );
    };