import styles from './SmartReminder.module.scss';
import {
  triggerWordReminder,
  startSmartReminder,
  stopSmartReminder,
} from '~/services/notificationService';
import { getSettings, updateSetting } from '~/services/settingsService';
import { useEffect, useState } from 'react';

const INTERVAL_OPTIONS = [
  { value: 15, label: 'Every 15 minutes' },
  { value: 30, label: 'Every 30 minutes' },
  { value: 60, label: 'Every 1 hour' },
  { value: 120, label: 'Every 2 hours' },
  { value: 1 / 6, label: 'Every 10 seconds' },
];

function SmartReminder() {
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderInterval, setReminderInterval] = useState(30);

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
  );
}

export default SmartReminder;
