import { Monitor, Moon, Sun } from 'lucide-react';
import styles from './Settings.module.scss';
import { useTheme } from '~/Provider/ThemeProvider/ThemeProvider';
import clsx from 'clsx';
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

function Settings() {
  const { userTheme, setUserTheme } = useTheme();

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>Settings</header>

      <div className={styles.settingsContainer}>
        <div className={styles.settingsContent}>
          {/* Card 1: Appearance */}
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

          {/* Card 2: Smart Reminder */}
          <section className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <h3>Smart Reminder</h3>
            </div>
            <div className={styles.settingRow}>
              <span>Enable vocabulary reminder</span>
            </div>
            <div className={styles.settingRow}>
              <span>Reminder interval</span>
            </div>
          </section>

          {/* Card 3: System */}
          <section className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <h3>System</h3>
            </div>
            <div className={styles.settingRow}>
              <label>
                <input type="checkbox" /> Launch on system startup
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Settings;
