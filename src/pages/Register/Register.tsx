    import { useForm } from 'react-hook-form';
    import { zodResolver } from '@hookform/resolvers/zod';
    import { useNavigate, Link } from 'react-router-dom';
    import { registerSchema } from '../../app/types/auth';
    import type { RegisterFormData } from '../../app/types/auth';
    import { useAuthStore } from '../../app/store/authStore';
    import { Button } from '../../UI/Button/Button';
    import { Input } from '../../UI/Input/Input';
    import styles from './Register.module.scss';

    export const Register = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema)
    });
    const navigate = useNavigate();
    const registerUser = useAuthStore(state => state.register);

    const onSubmit = async (data: RegisterFormData) => {
        try {
        await registerUser(data.email, data.password);
        navigate('/');
        } catch (error) {
        alert(error instanceof Error ? error.message : 'Ошибка регистрации');
        }
    };

    return (
        <div className={styles.register}>
        <div className={styles.card}>
            <h1 className={styles.title}>Создать аккаунт</h1>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <Input
                label="Email"
                placeholder="example@mail.ru"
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
            <Input
                label="Подтвердите пароль"
                type="password"
                placeholder="••••••"
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
            />
            <Button
                type="submit"
                variant="primary"
                className={styles.button}
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Регистрация...' : 'Зарегистрироваться'}
            </Button>
            </form>
            <p className={styles.footer}>
            Уже есть аккаунт? <Link to="/auth/login">Войти</Link>
            </p>
        </div>
        </div>
    );
    };