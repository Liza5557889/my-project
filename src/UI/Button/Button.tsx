    import styles from './Button.module.scss';

    interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary';
    type?: 'button' | 'submit' | 'reset';  // 👈 Добавьте
    className?: string;                   // 👈 Добавьте
    disabled?: boolean;                   // 👈 Добавьте
    }

    export const Button = ({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
    className = '',
    disabled = false,
    }: ButtonProps) => {
    return (
        <button
        type={type}
        className={`${styles.button} ${styles[variant]} ${className}`}
        onClick={onClick}
        disabled={disabled}
        >
        {children}
        </button>
    );
    };