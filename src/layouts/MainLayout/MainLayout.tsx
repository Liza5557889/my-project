import { Outlet } from 'react-router-dom';
import { Header } from '../../UI/Header/Header';   // 👈 изменено с widgets на UI
import { Footer } from '../../UI/Footer/Footer';   // 👈 изменено с widgets на UI
import styles from './MainLayout.module.scss';

export const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.content}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};