    import { useCartStore } from '../../app/store/cartStore';
    import type { CartItem } from '../../app/store/cartStore';
    import { Button } from '../../UI/Button/Button';
    import styles from './Cart.module.scss';

    export const Cart = () => {
    const {
        items,
        removeItem,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getTotalPrice,
    } = useCartStore();

    if (items.length === 0) {
        return (
        <div className={styles.empty}>
            <h2>Корзина пуста</h2>
            <p>Добавьте товары из каталога</p>
            <Button variant="primary" onClick={() => (window.location.href = '/catalog')}>
            Перейти в каталог
            </Button>
        </div>
        );
    }

    return (
        <div className={styles.cart}>
        <h1>Корзина</h1>
        <div className={styles.list}>
            {items.map((item: CartItem) => (
            <div key={item.id} className={styles.item}>
                <div className={styles.image}>
                <img src={item.image} alt={item.name} />
                </div>
                <div className={styles.info}>
                <h3>{item.name}</h3>
                <p className={styles.price}>₽{item.price.toLocaleString()}</p>
                </div>
                <div className={styles.quantity}>
                <button onClick={() => decreaseQuantity(item.id)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
                <div className={styles.total}>
                ₽{(item.price * item.quantity).toLocaleString()}
                </div>
                <button className={styles.remove} onClick={() => removeItem(item.id)}>
                ✕
                </button>
            </div>
            ))}
        </div>

        <div className={styles.summary}>
            <div className={styles.totalPrice}>
            <strong>Итого:</strong> ₽{getTotalPrice().toLocaleString()}
            </div>
            <div className={styles.actions}>
            <Button variant="secondary" onClick={clearCart}>
                Очистить корзину
            </Button>
            <Button variant="primary">Оформить заказ</Button>
            </div>
        </div>
        </div>
    );
    };