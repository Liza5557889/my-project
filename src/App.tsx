import { Button } from './UI/Button/Button';
import { Input } from './UI/Input/Input';
import { Card } from './UI/Card/Card';
import { Header } from './UI/Header/Header';
import { Footer } from './UI/Footer/Footer';
import './App.css';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header cartCount={3} />

      <main style={{ flex: 1, padding: '40px' }}>
        <h1>🛒 Мой интернет-магазин</h1>

        <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
          <Button variant="primary">Купить</Button>
          <Button variant="secondary">Отмена</Button>
        </div>

        <div style={{ marginTop: '30px', maxWidth: '300px' }}>
          <Input placeholder="Поиск товаров..." label="Поиск" />
        </div>

        <div style={{ display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
          <Card title="Смартфон" price="₽50 000">
            <Button variant="primary">В корзину</Button>
          </Card>
          <Card title="Ноутбук" price="₽80 000">
            <Button variant="primary">В корзину</Button>
          </Card>
          <Card title="Наушники" price="₽5 000">
            <Button variant="primary">В корзину</Button>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;