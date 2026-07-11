    import { useForm } from 'react-hook-form';
    import { zodResolver } from '@hookform/resolvers/zod';
    import { useNavigate, Link } from 'react-router-dom';
    import { loginSchema } from '../../app/types/auth';
    import type { LoginFormData } from '../../app/types/auth';
    import { useAuthStore } from '../../app/store/authStore';
    import { Button } from '../../UI/Button/Button';
    import { Input } from '../../UI/Input/Input';
    import styles from './Login.module.scss';

    export const Login = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema)
    });
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login);

    const onSubmit = async (data: LoginFormData) => {
        try {
        await login(data.email, data.password);
        navigate('/');
        } catch (error) {
        alert(error instanceof Error ? error.message : 'Ошибка входа');
        }
    };

    return (
        <div className={styles.login}>
        <div className={styles.card}>
            <h1 className={styles.title}>Вход в аккаунт</h1>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <Input
                label="Email"
                placeholder="example@mail.ru"
                type="email"
                {...register('email')}
                error={errors.email?.message}
            />
            <Input
                label="Пароль"
                type="password"
                placeholder="••••••"
                {...register('password')}
                error={errors.password?.message}
            />
            <Button
                type="submit"
                variant="primary"
                className={styles.button}
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Вход...' : 'Войти'}
            </Button>
            </form>
            <p className={styles.footer}>
            Нет аккаунта? <Link to="/auth/register">Зарегистрироваться</Link>
            </p>
        </div>
        </div>
    );
    };