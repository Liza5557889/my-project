    import styles from './Input.module.scss';

    interface InputProps {
    placeholder?: string;
    type?: 'text' | 'password' | 'email';
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    }

    export const Input = ({
    placeholder,
    type = 'text',
    value,
    onChange,
    label,
    }: InputProps) => {
    return (
        <div className={styles.inputWrapper}>
        {label && <label className={styles.label}>{label}</label>}
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={styles.input}
        />
        </div>
    );
    };