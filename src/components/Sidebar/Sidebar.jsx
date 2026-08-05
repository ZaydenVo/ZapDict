import { BookOpen, History, Search, Settings } from 'lucide-react';
import { MenuItem } from './MenuItem';
import styles from './Sidebar.module.scss';

function Sidebar() {
  return (
    <aside className={styles.wrapper}>
      <nav className={styles.navigation}>
        <MenuItem to="/" icon={<Search size={20} />} title="Search" />
        <MenuItem
          to="/notebook"
          icon={<BookOpen size={20} />}
          title="Notebook"
        />
        <MenuItem to="/history" icon={<History size={20} />} title="History" />
        <MenuItem
          to="/settings"
          icon={<Settings size={20} />}
          title="Settings"
        />
      </nav>
    </aside>
  );
}

export default Sidebar;
