    import { useAuthStore } from '../../app/store/authStore';
    import { Button } from '../../UI/Button/Button';
    import styles from './Profile.module.scss';

    export const Profile = () => {
    const { user, logout } = useAuthStore();

    return (
        <div className={styles.profile}>
        <h1>👤 Профиль пользователя</h1>
        <div className={styles.card}>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Роль:</strong> {user?.role === 'admin' ? 'Администратор' : 'Пользователь'}</p>
            <Button variant="secondary" onClick={logout}>
            Выйти
            </Button>
        </div>
        </div>
    );
    };