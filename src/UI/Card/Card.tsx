    import styles from './Card.module.scss';

    interface CardProps {
    title: string;
    price?: React.ReactNode; 
    image?: string;
    children?: React.ReactNode;
    }

    export const Card = ({ title, price, image, children }: CardProps) => {
    return (
        <div className={styles.card}>
        {image && <div className={styles.image}>{image}</div>}
        <h3 className={styles.title}>{title}</h3>
        {price && <div className={styles.price}>{price}</div>}
        <div className={styles.actions}>{children}</div>
        </div>
    );
    };