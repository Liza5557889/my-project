    import { useState, useEffect } from 'react';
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
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('popular');
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const addItem = useCartStore(state => state.addItem);

    useEffect(() => {
        const mockProducts: Product[] = [
        { id: 1, name: 'iPhone 15 Pro', price: 99990, image: '📱', description: 'Флагманский смартфон Apple', category: 'phones', discount: 10, isNew: true },
        { id: 2, name: 'Samsung Galaxy S24', price: 84990, image: '📱', description: 'Мощный Android-смартфон', category: 'phones', discount: 5 },
        { id: 3, name: 'Xiaomi 14 Pro', price: 59990, image: '📱', description: 'Отличный бюджетный флагман', category: 'phones' },
        { id: 4, name: 'Google Pixel 8', price: 74990, image: '📱', description: 'Чистый Android с AI-функциями', category: 'phones', isNew: true },
        { id: 5, name: 'MacBook Pro 16"', price: 199990, image: '💻', description: 'Мощный ноутбук для профессионалов', category: 'laptops', discount: 15 },
        { id: 6, name: 'Dell XPS 15', price: 159990, image: '💻', description: 'Идеальный ноутбук для работы', category: 'laptops' },
        { id: 7, name: 'ASUS ROG Zephyrus', price: 179990, image: '💻', description: 'Игровой ноутбук', category: 'laptops', discount: 10 },
        { id: 8, name: 'Lenovo ThinkPad X1', price: 139990, image: '💻', description: 'Надёжный бизнес-ноутбук', category: 'laptops', isNew: true },
        { id: 9, name: 'AirPods Pro 2', price: 24990, image: '🎧', description: 'Беспроводные наушники с шумоподавлением', category: 'headphones', discount: 20 },
        { id: 10, name: 'Sony WH-1000XM5', price: 29990, image: '🎧', description: 'Лучшие наушники с шумоподавлением', category: 'headphones' },
        { id: 11, name: 'JBL Tune 770NC', price: 14990, image: '🎧', description: 'Бюджетные наушники с хорошим звуком', category: 'headphones', discount: 10 },
        { id: 12, name: 'Apple Watch Ultra 2', price: 79990, image: '⌚', description: 'Умные часы для экстремалов', category: 'watches', discount: 10, isNew: true },
        { id: 13, name: 'Samsung Galaxy Watch 6', price: 39990, image: '⌚', description: 'Стильные умные часы', category: 'watches' },
        { id: 14, name: 'Garmin Fenix 7', price: 69990, image: '⌚', description: 'Спортивные часы с GPS', category: 'watches', discount: 15 },
        { id: 15, name: 'iPad Pro 12.9"', price: 99990, image: '📟', description: 'Профессиональный планшет', category: 'tablets', discount: 10 },
        { id: 16, name: 'Samsung Galaxy Tab S9', price: 79990, image: '📟', description: 'Мощный Android-планшет', category: 'tablets' },
        { id: 17, name: 'Механическая клавиатура', price: 5990, image: '⌨️', description: 'Игровая клавиатура с подсветкой', category: 'accessories', discount: 25 },
        { id: 18, name: 'Мышь Logitech MX Master', price: 7990, image: '🖱️', description: 'Профессиональная мышь', category: 'accessories' },
        { id: 19, name: 'Зарядное устройство GaN', price: 2990, image: '🔌', description: 'Быстрая зарядка для всех устройств', category: 'accessories', discount: 15 },
        { id: 20, name: 'Чехол для смартфона', price: 1990, image: '📱', description: 'Защитный чехол', category: 'accessories' },
        ];

        setProducts(mockProducts);
        setFilteredProducts(mockProducts);
        setLoading(false);
    }, []);

    useEffect(() => {
        let result = products;

        if (searchTerm.trim()) {
        result = result.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        }

        if (selectedCategory !== 'all') {
        result = result.filter(p => p.category === selectedCategory);
        }

        switch (sortBy) {
        case 'price-asc':
            result.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            result.sort((a, b) => b.price - a.price);
            break;
        case 'discount':
            result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
            break;
        default:
            break;
        }

        setFilteredProducts(result);
    }, [searchTerm, selectedCategory, sortBy, products]);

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

        setToastMessage(`${product.name} добавлен в корзину! 🛒`);
    };

    const categories = [
        { value: 'all', label: 'Все товары' },
        { value: 'phones', label: '📱 Смартфоны' },
        { value: 'laptops', label: '💻 Ноутбуки' },
        { value: 'headphones', label: '🎧 Наушники' },
        { value: 'watches', label: '⌚ Часы' },
        { value: 'tablets', label: '📟 Планшеты' },
        { value: 'accessories', label: '🔌 Аксессуары' },
    ];

    if (loading) {
        return <div className={styles.loading}>Загрузка товаров...</div>;
    }

    return (
        <div className={styles.catalog}>
        <h1>🛒 Каталог товаров</h1>

        <div className={styles.filters}>
            <div className={styles.searchWrapper}>
            <input
                type="text"
                placeholder="🔍 Поиск товаров..."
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
                {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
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
                {product.isNew && (
                <div className={styles.newBadge}>Новинка</div>
                )}
                <Card
                title={product.name}
                price={
                    product.discount
                    ? <>
                        <span className={styles.oldPrice}>₽{product.price.toLocaleString()}</span>
                        <span className={styles.discountPrice}>
                            ₽{Math.round(product.price * (1 - product.discount / 100)).toLocaleString()}
                        </span>
                        </>
                    : `₽${product.price.toLocaleString()}`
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
            <p>😕 Товары не найдены</p>
            </div>
        )}

        {toastMessage && (
            <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
        )}
        </div>
    );
    };