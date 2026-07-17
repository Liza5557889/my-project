    import { useState, useEffect, useMemo } from 'react';
    import { Card } from '../../UI/Card/Card';
    import { Button } from '../../UI/Button/Button';
    import { useCartStore } from '../../app/store/cartStore';
    import { Toast } from '../../UI/Toast/Toast';
    import styles from './Catalog.module.scss';

    interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
    category: string;
    discount?: number;
    isNew?: boolean;
    }

    export const Catalog = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('popular');
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const addItem = useCartStore(state => state.addItem);

    useEffect(() => {
        const mockProducts: Product[] = [
        // Смартфоны
        {
            id: 1,
            name: 'iPhone 15 Pro',
            price: 99990,
            image: 'https://avatars.mds.yandex.net/i?id=d9f7088aaa4848683440e84fd5c2b4941c573873-5287388-images-thumbs&n=13',
            description: 'Флагманский смартфон Apple',
            category: 'phones',
            discount: 10,
            isNew: true,
        },
        {
            id: 2,
            name: 'Samsung Galaxy S24',
            price: 84990,
            image: 'https://avatars.mds.yandex.net/i?id=7fa349ac26a6b7b0fc97c945e12aec879e43e2e4-4809769-images-thumbs&n=13',
            description: 'Мощный Android-смартфон',
            category: 'phones',
            discount: 5,
        },
        // Ноутбуки
        {
            id: 3,
            name: 'MacBook Pro 16',
            price: 199990,
            image: 'https://avatars.mds.yandex.net/i?id=5a3a44c505a2ba7622abc5502942210b60101f87-5351814-images-thumbs&n=13',
            description: 'Мощный ноутбук для профессионалов',
            category: 'laptops',
            discount: 15,
        },
        {
            id: 4,
            name: 'Dell XPS 15',
            price: 159990,
            image: 'https://avatars.mds.yandex.net/i?id=af6022ae4ea5f8b728912a3242089ed081f3320a-12502489-images-thumbs&n=13',
            description: 'Идеальный ноутбук для работы',
            category: 'laptops',
        },
        // Наушники
        {
            id: 5,
            name: 'AirPods Pro 2',
            price: 24990,
            image: 'https://avatars.mds.yandex.net/i?id=cbde559a7eb42ec511fe45372976d5c7400c82fd-10649741-images-thumbs&n=13',
            description: 'Беспроводные наушники с шумоподавлением',
            category: 'headphones',
            discount: 20,
        },
        {
            id: 6,
            name: 'Sony WH-1000XM5',
            price: 29990,
            image: 'https://avatars.mds.yandex.net/i?id=8b0fa6ca86b43e4fa901789811fbe622e98d7595-5233076-images-thumbs&n=13',
            description: 'Лучшие наушники с шумоподавлением',
            category: 'headphones',
        },
        // Часы
        {
            id: 7,
            name: 'Apple Watch Ultra 2',
            price: 79990,
            image: 'https://avatars.mds.yandex.net/i?id=c74e7de9e3f1fc7717877fd70fc5fadfbac0d661-12614240-images-thumbs&n=13',
            description: 'Умные часы для экстремалов',
            category: 'watches',
            discount: 10,
            isNew: true,
        },
        {
            id: 8,
            name: 'Samsung Galaxy Watch 6',
            price: 39990,
            image: 'https://avatars.mds.yandex.net/i?id=154655244d844169ffb48459e6110c4b8d202216-8492330-images-thumbs&n=13',
            description: 'Стильные умные часы',
            category: 'watches',
        },
        // Планшеты
        {
            id: 9,
            name: 'iPad Pro 12.9',
            price: 99990,
            image: 'https://avatars.mds.yandex.net/i?id=133fc80d63eb33089154255882c375c3e7097d55-9221149-images-thumbs&n=13',
            description: 'Профессиональный планшет',
            category: 'tablets',
            discount: 10,
        },
        {
            id: 10,
            name: 'Samsung Galaxy Tab S9',
            price: 79990,
            image: 'https://avatars.mds.yandex.net/i?id=2442ae68e94735cae5a5740a711698495c48cfee-6550908-images-thumbs&n=13',
            description: 'Мощный Android-планшет',
            category: 'tablets',
        },
        // Аксессуары
        {
            id: 11,
            name: 'Logitech G Pro X',
            price: 15990,
            image: 'https://avatars.mds.yandex.net/i?id=254f2d1d8e3b0e5294609769c7411d66e891be95-5878741-images-thumbs&n=13',
            description: 'Игровая механическая клавиатура с подсветкой',
            category: 'accessories',
            discount: 25,
        },
        {
            id: 12,
            name: 'Мышь Logitech MX Master',
            price: 7990,
            image: 'https://avatars.mds.yandex.net/i?id=ffe33e9fc6223c89f9e81dc46102d8d504288934-11549747-images-thumbs&n=13',
            description: 'Профессиональная мышь',
            category: 'accessories',
        },
        ];

        setProducts(mockProducts);
        setLoading(false);
    }, []);

    // 👇 ИСПОЛЬЗУЕМ useMemo ДЛЯ ФИЛЬТРАЦИИ И СОРТИРОВКИ
    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (searchTerm.trim()) {
        result = result.filter(
            (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        }

        if (selectedCategory !== 'all') {
        result = result.filter((p) => p.category === selectedCategory);
        }

        if (sortBy === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'discount') {
        result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        }

        return result;
    }, [products, searchTerm, selectedCategory, sortBy]);

    const handleAddToCart = (product: Product) => {
        const finalPrice = product.discount
        ? Math.round(product.price * (1 - product.discount / 100))
        : product.price;

        addItem({
        id: product.id,
        name: product.name,
        price: finalPrice,
        image: product.image,
        });

        setToastMessage(`${product.name} добавлен в корзину!`);
    };

    const categories = [
        { value: 'all', label: 'Все товары' },
        { value: 'phones', label: 'Смартфоны' },
        { value: 'laptops', label: 'Ноутбуки' },
        { value: 'headphones', label: 'Наушники' },
        { value: 'watches', label: 'Часы' },
        { value: 'tablets', label: 'Планшеты' },
        { value: 'accessories', label: 'Аксессуары' },
    ];

    if (loading) {
        return <div className={styles.loading}>Загрузка товаров...</div>;
    }

    return (
        <div className={styles.catalog}>
        <h1>Каталог товаров</h1>

        <div className={styles.filters}>
            <div className={styles.searchWrapper}>
            <input
                type="text"
                placeholder="Поиск товаров..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
            />
            </div>

            <div className={styles.filterControls}>
            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={styles.select}
            >
                {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                    {cat.label}
                </option>
                ))}
            </select>

            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.select}
            >
                <option value="popular">Популярные</option>
                <option value="price-asc">Сначала дешёвые</option>
                <option value="price-desc">Сначала дорогие</option>
                <option value="discount">По скидке</option>
            </select>
            </div>
        </div>

        <div className={styles.resultsCount}>
            Найдено: {filteredProducts.length} товаров
        </div>

        <div className={styles.grid}>
            {filteredProducts.map((product) => (
            <div key={product.id} className={styles.productWrapper}>
                {product.discount && (
                <div className={styles.discountBadge}>-{product.discount}%</div>
                )}
                {product.isNew && <div className={styles.newBadge}>Новинка</div>}
                <Card
                title={product.name}
                price={
                    product.discount ? (
                    <>
                        <span className={styles.oldPrice}>
                        ₽{product.price.toLocaleString()}
                        </span>
                        <span className={styles.discountPrice}>
                        ₽
                        {Math.round(
                            product.price * (1 - product.discount / 100)
                        ).toLocaleString()}
                        </span>
                    </>
                    ) : (
                    `₽${product.price.toLocaleString()}`
                    )
                }
                image={product.image}
                >
                <Button variant="primary" onClick={() => handleAddToCart(product)}>
                    В корзину
                </Button>
                </Card>
            </div>
            ))}
        </div>

        {filteredProducts.length === 0 && (
            <div className={styles.empty}>
            <p>Товары не найдены</p>
            </div>
        )}

        {toastMessage && (
            <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
        )}
        </div>
    );
    };