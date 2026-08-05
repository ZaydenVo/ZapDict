import { NavLink } from 'react-router-dom';
import styles from './MenuItem.module.scss';
import clsx from 'clsx';

function MenuItem({ to, icon, className, title }) {
  return (
    <NavLink
      className={(nav) =>
        clsx(styles.menuItem, className, { [styles.active]: nav.isActive })
      }
      to={to}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.title}>{title}</span>
    </NavLink>
  );
}

export default MenuItem;
