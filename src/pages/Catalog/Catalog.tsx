    import { useState, useEffect } from 'react';
    import { Card } from '../../UI/Card/Card';
    import { Button } from '../../UI/Button/Button';
    import styles from './Catalog.module.scss';

    interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
    }

    export const Catalog = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const mockProducts: Product[] = [
        { id: 1, name: 'Смартфон', price: 50000, image: '📱', description: 'Мощный смартфон' },
        { id: 2, name: 'Ноутбук', price: 80000, image: '💻', description: 'Игровой ноутбук' },
        { id: 3, name: 'Наушники', price: 5000, image: '🎧', description: 'Беспроводные наушники' },
        { id: 4, name: 'Планшет', price: 35000, image: '📟', description: 'Планшет для работы' },
        { id: 5, name: 'Часы', price: 15000, image: '⌚', description: 'Умные часы' },
        { id: 6, name: 'Клавиатура', price: 3000, image: '⌨️', description: 'Механическая клавиатура' },
        ];
        setProducts(mockProducts);
        setLoading(false);
    }, []);

    if (loading) {
        return <div className={styles.loading}>Загрузка товаров...</div>;
    }

    return (
        <div className={styles.catalog}>
        <h1>Каталог товаров</h1>
        <div className={styles.grid}>
            {products.map((product) => (
            <Card
                key={product.id}
                title={product.name}
                price={`₽${product.price.toLocaleString()}`}
                image={product.image}
            >
                <Button variant="primary">В корзину</Button>
            </Card>
            ))}
        </div>
        </div>
    );
    };