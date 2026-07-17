    import { useEffect } from 'react';
    import styles from './Toast.module.scss';

    interface ToastProps {
    message: string;
    onClose: () => void;
    duration?: number;
    }

    export const Toast = ({ message, onClose, duration = 2000 }: ToastProps) => {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className={styles.toast}>
        <span>{message}</span>
        <button onClick={onClose} className={styles.close}>✕</button>
        </div>
    );
    };