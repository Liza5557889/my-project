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
        {image && (
            <img
            src={image}
            alt={title}
            className={styles.image}
            onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x150?text=No+Image';
            }}
            />
        )}
        <h3 className={styles.title}>{title}</h3>
        {price && <div className={styles.price}>{price}</div>}
        <div className={styles.actions}>{children}</div>
        </div>
    );
    };