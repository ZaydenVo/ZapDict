import styles from './Appearance.module.scss';
import { Monitor, Moon, Sun } from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from '~/Provider/ThemeProvider/ThemeProvider';
import { updateSetting } from '~/services/settingsService';

const THEME_OPTIONS = [
  {
    value: 'light',
    label: 'Light',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System',
    icon: Monitor,
  },
];

function Appearance() {
  const { userTheme, setUserTheme } = useTheme();

  return (
    <section className={styles.settingsCard}>
      <div className={styles.cardHeader}>
        <h3>Appearance</h3>
        <p>Customize how the application looks on your device.</p>
      </div>

      <div className={styles.themeGrid}>
        {THEME_OPTIONS.map((option) => (
          <button
            key={option.value}
            className={clsx(styles.themeOption, {
              [styles.isActive]: userTheme === option.value,
            })}
            onClick={() => {
              updateSetting('theme', option.value);
              setUserTheme(option.value);
            }}
          >
            <option.icon size={16} />
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Appearance;
