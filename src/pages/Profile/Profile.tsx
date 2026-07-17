    import { useAuthStore } from '../../app/store/authStore';
    import { Button } from '../../UI/Button/Button';
    import styles from './Profile.module.scss';

    export const Profile = () => {
    const { user, logout } = useAuthStore();

    return (
        <div className={styles.profile}>
        <h1 className={styles.title}>Профиль пользователя</h1>
        <div className={styles.card}>
            <div className={styles.field}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{user?.email}</span>
            </div>
            <div className={styles.field}>
            <span className={styles.label}>Роль</span>
            <span className={styles.value}>
                {user?.role === 'admin' ? 'Администратор' : 'Пользователь'}
            </span>
            </div>
            <Button variant="secondary" onClick={logout} className={styles.logoutBtn}>
            Выйти
            </Button>
        </div>
        </div>
    );
    };