import { Sidebar } from '~/components/Sidebar';
import styles from './MainLayout.module.scss';

function MainLayout({ children }) {
  return (
    <div className={styles.wrapper}>
      <Sidebar />
      <div className={styles.content}>{children}</div>
    </div>
  );
}

export default MainLayout;
