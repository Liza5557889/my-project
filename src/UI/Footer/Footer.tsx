    import styles from './Footer.module.scss';

    export const Footer = () => {
    return (
        <footer className={styles.footer}>
        <div className={styles.content}>
            <p>© 2026 TechApple. Все права защищены.</p>
            <div className={styles.links}>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Контакты</a>
            </div>
        </div>
        </footer>
    );
    };