import { useAuthStore } from '../../app/store/authStore';
import styles from './Admin.module.scss';

export const Admin = () => {
    const { user } = useAuthStore();

    return (
        <div className={styles.admin}>
        <h1>Админ-панель</h1>
        <p>Добро пожаловать, {user?.email}!</p>

        <div className={styles.cards}>
            <div className={styles.card}>
            <h3>Управление товарами</h3>
            <p>Добавление, редактирование, удаление товаров</p>
            <button className={styles.btn}>Перейти</button>
            </div>
            <div className={styles.card}>
            <h3>Пользователи</h3>
            <p>Просмотр и управление пользователями</p>
            <button className={styles.btn}>Перейти</button>
            </div>
            <div className={styles.card}>
            <h3>Статистика</h3>
            <p>Аналитика продаж и посещений</p>
            <button className={styles.btn}>Перейти</button>
            </div>
            <div className={styles.card}>
            <h3>Настройки</h3>
            <p>Настройки сайта и магазина</p>
            <button className={styles.btn}>Перейти</button>
            </div>
        </div>
        </div>
    );
};