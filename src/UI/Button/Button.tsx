    import styles from './Button.module.scss';

    interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary';
    }

    export const Button = ({ 
    children, 
    onClick, 
    variant = 'primary' 
    }: ButtonProps) => {
    return (
        <button 
        className={`${styles.button} ${styles[variant]}`}
        onClick={onClick}
        >
        {children}
        </button>
    );
    };