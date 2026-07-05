    import styles from './Card.module.scss';

    interface CardProps {
    title: string;
    price?: string;
    image?: string;
    children?: React.ReactNode;
    }

    export const Card = ({ title, price, image, children }: CardProps) => {
    return (
        <div className={styles.card}>
        {image && <img src={image} alt={title} className={styles.image} />}
        <h3 className={styles.title}>{title}</h3>
        {price && <p className={styles.price}>{price}</p>}
        <div className={styles.actions}>{children}</div>
        </div>
    );
    };