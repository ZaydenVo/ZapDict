import { Monitor, Moon, Sun } from 'lucide-react';
import styles from './Settings.module.scss';
import { useTheme } from '~/Provider/ThemeProvider/ThemeProvider';
import clsx from 'clsx';
import { getSettings, updateSetting } from '~/services/settingsService';
import {
  triggerWordReminder,
  startSmartReminder,
  stopSmartReminder,
} from '~/services/notificationService';
import { useEffect, useState } from 'react';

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

const INTERVAL_OPTIONS = [
  { value: 15, label: 'Every 15 minutes' },
  { value: 30, label: 'Every 30 minutes' },
  { value: 60, label: 'Every 1 hour' },
  { value: 120, label: 'Every 2 hours' },
];

function Settings() {
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderInterval, setReminderInterval] = useState(30);
  const { userTheme, setUserTheme } = useTheme();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settings = await getSettings();
        if (settings) {
          setReminderEnabled(settings?.reminder_enabled);
          setReminderInterval(settings?.reminder_interval || 30);
        }
      } catch (error) {
        console.error('Failed to fetch settings: ', error);
      }
    };

    fetchSettings();
  }, []);

  const handleToggleReminder = async (e) => {
    const isChecked = e.target.checked;
    setReminderEnabled(isChecked);

    await updateSetting('reminder_enabled', isChecked);

    if (isChecked) {
      startSmartReminder(reminderInterval);
    } else {
      stopSmartReminder();
    }
  };

  const handleChangeInterval = async (e) => {
    const minutes = Number(e.target.value);
    setReminderInterval(minutes);

    await updateSetting('reminder_interval', minutes);

    if (reminderEnabled) {
      startSmartReminder(minutes);
    }
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>Settings</header>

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
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={reminderEnabled}
                onChange={handleToggleReminder}
              />
              <span className={styles.slider}></span>
            </label>
          </div>

          <div className={styles.settingRow}>
            <span>Reminder interval</span>
            <select
              className={styles.selectInput}
              value={reminderInterval}
              onChange={handleChangeInterval}
              disabled={!reminderEnabled}
            >
              {INTERVAL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.settingRow}>
            <span>Preview notification</span>
            <button
              type="button"
              className={styles.testBtn}
              onClick={triggerWordReminder}
            >
              Send Now
            </button>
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
  );
}

export default Settings;
