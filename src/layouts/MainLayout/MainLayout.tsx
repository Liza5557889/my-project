import { Outlet } from 'react-router-dom';
import { Header } from '../../UI/Header/Header';   
import { Footer } from '../../UI/Footer/Footer';   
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