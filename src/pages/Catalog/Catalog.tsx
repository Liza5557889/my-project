    import { useState, useEffect, useMemo } from 'react';
    import { useSearchParams } from 'react-router-dom';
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
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryFromUrl = searchParams.get('category') || 'all';
    
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
    const [sortBy, setSortBy] = useState('popular');
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const addItem = useCartStore(state => state.addItem);

    useEffect(() => {
        const mockProducts: Product[] = [
        // iPhone
        {
            id: 1,
            name: 'iPhone 16 Pro',
            price: 129990,
            image: 'https://avatars.mds.yandex.net/i?id=48ac29e07486265373f68f1324b1452dcd10a2e7-12799296-images-thumbs&n=13',
            description: 'Флагманский смартфон Apple с титановым корпусом',
            category: 'iphone',
            isNew: true,
            discount: 10,
        },
        {
            id: 2,
            name: 'iPhone 16',
            price: 99990,
            image: 'https://avatars.mds.yandex.net/i?id=ca3f5786314e6925b404483b684ee968b10365dd-5859794-images-thumbs&n=13',
            description: 'Мощный смартфон с улучшенной камерой',
            category: 'iphone',
        },
        {
            id: 3,
            name: 'iPhone 15 Pro',
            price: 109990,
            image: 'https://avatars.mds.yandex.net/i?id=1556f8366f25731388ce790442ec68b1ad4fb9c4-7758812-images-thumbs&n=13',
            description: 'Профессиональный смартфон с динамическим островом',
            category: 'iphone',
            discount: 15,
        },
        
        // Mac
        {
            id: 4,
            name: 'MacBook Pro 16"',
            price: 259990,
            image: 'https://avatars.mds.yandex.net/i?id=83bad124eea120e84e6eb40324f95c47bb9be93c-4012459-images-thumbs&n=13',
            description: 'Профессиональный ноутбук на чипе M3 Max',
            category: 'mac',
            isNew: true,
        },
        {
            id: 5,
            name: 'MacBook Air 13"',
            price: 149990,
            image: 'https://avatars.mds.yandex.net/i?id=0404727603847d21a7c2789bf3f3fd01ee434aae-5235458-images-thumbs&n=13',
            description: 'Лёгкий и мощный ноутбук на чипе M3',
            category: 'mac',
            discount: 10,
        },
        {
            id: 6,
            name: 'iMac 24"',
            price: 189990,
            image: 'https://avatars.mds.yandex.net/i?id=48c244aa3cbbb6d222144ec08f6154dab9c37727-5883346-images-thumbs&n=13',
            description: 'Стильный моноблок с чипом M3 в 7 цветах',
            category: 'mac',
        },
        
        // AirPods
        {
            id: 7,
            name: 'AirPods Pro 2',
            price: 24990,
            image: 'https://avatars.mds.yandex.net/i?id=f6a891dcd45ff89d9315d820332aa8a012ae4ab7-5436731-images-thumbs&n=13',
            description: 'Беспроводные наушники с активным шумоподавлением',
            category: 'airpods',
            discount: 20,
        },
        {
            id: 8,
            name: 'AirPods Max',
            price: 59990,
            image: 'https://avatars.mds.yandex.net/i?id=804bf0ac9480607b0a43d0f2196b411326e3a91e-4034266-images-thumbs&n=13',
            description: 'Полноразмерные наушники премиум-класса',
            category: 'airpods',
            isNew: true,
        },
        {
            id: 9,
            name: 'AirPods 4',
            price: 15990,
            image: 'https://avatars.mds.yandex.net/i?id=6128292c483ef03bfafb96c5e90420145ac3f5b8-4454238-images-thumbs&n=13',
            description: 'Обновлённые беспроводные наушники',
            category: 'airpods',
        },
        
        // Watch
        {
            id: 10,
            name: 'Apple Watch Ultra 2',
            price: 89990,
            image: 'https://avatars.mds.yandex.net/i?id=c74e7de9e3f1fc7717877fd70fc5fadfbac0d661-12614240-images-thumbs&n=13',
            description: 'Умные часы для экстремальных условий',
            category: 'watch',
            isNew: true,
            discount: 10,
        },
        {
            id: 11,
            name: 'Apple Watch Series 10',
            price: 49990,
            image: 'https://cdn.dummyjson.com/product-images/14/thumbnail.jpg',
            description: 'Классические умные часы с большим дисплеем',
            category: 'watch',
        },
        {
            id: 12,
            name: 'Apple Watch SE',
            price: 29990,
            image: 'https://cdn.dummyjson.com/product-images/15/thumbnail.jpg',
            description: 'Доступные умные часы с основными функциями',
            category: 'watch',
            discount: 15,
        },
        
        // iPad
        {
            id: 13,
            name: 'iPad Pro 13"',
            price: 119990,
            image: 'https://cdn.dummyjson.com/product-images/16/thumbnail.jpg',
            description: 'Профессиональный планшет с чипом M4',
            category: 'ipad',
            isNew: true,
        },
        {
            id: 14,
            name: 'iPad Air 11"',
            price: 79990,
            image: 'https://cdn.dummyjson.com/product-images/17/thumbnail.jpg',
            description: 'Лёгкий и мощный планшет для учёбы и работы',
            category: 'ipad',
        },
        {
            id: 15,
            name: 'iPad mini',
            price: 59990,
            image: 'https://cdn.dummyjson.com/product-images/18/thumbnail.jpg',
            description: 'Компактный планшет для повседневных задач',
            category: 'ipad',
            discount: 10,
        },
        
        // Аксессуары
        {
            id: 16,
            name: 'Чехол MagSafe',
            price: 4990,
            image: 'https://cdn.dummyjson.com/product-images/19/thumbnail.jpg',
            description: 'Оригинальный чехол с поддержкой MagSafe',
            category: 'accessories',
        },
        {
            id: 17,
            name: 'Зарядный блок 20W',
            price: 2990,
            image: 'https://cdn.dummyjson.com/product-images/20/thumbnail.jpg',
            description: 'Быстрая зарядка для всех устройств Apple',
            category: 'accessories',
            discount: 15,
        },
        {
            id: 18,
            name: 'Кабель USB-C',
            price: 1990,
            image: 'https://cdn.dummyjson.com/product-images/21/thumbnail.jpg',
            description: 'Оригинальный кабель для зарядки и синхронизации',
            category: 'accessories',
        },
        ];

        setProducts(mockProducts);
        setLoading(false);
    }, []);

    // Фильтрация
    useEffect(() => {
        if (categoryFromUrl && categoryFromUrl !== 'all') {
        setSelectedCategory(categoryFromUrl);
        }
    }, [categoryFromUrl]);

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
        { value: 'iphone', label: 'iPhone' },
        { value: 'mac', label: 'Mac' },
        { value: 'airpods', label: 'AirPods' },
        { value: 'watch', label: 'Watch' },
        { value: 'ipad', label: 'iPad' },
        { value: 'accessories', label: 'Аксессуары' },
    ];

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
        if (category === 'all') {
        setSearchParams({});
        } else {
        setSearchParams({ category });
        }
    };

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
                onChange={(e) => handleCategoryChange(e.target.value)}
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