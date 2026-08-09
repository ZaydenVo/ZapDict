import { useEffect, useState } from 'react';
import styles from './System.module.scss';
import clsx from 'clsx';
import {
  checkIsAutostartEnabled,
  setAutostart,
} from '~/services/autostartService';
import { getSettings, updateSetting } from '~/services/settingsService';

function System() {
  const [autoStart, setAutoStart] = useState(false);
  const [startMinimized, setStartMinimized] = useState(false);

  useEffect(() => {
    const initSystemSettings = async () => {
      try {
        const isSystemAutostart = await checkIsAutostartEnabled();
        setAutoStart(isSystemAutostart);

        const settings = await getSettings();
        if (settings) {
          const isMinimized =
            settings?.start_minimized === true ||
            settings?.start_minimized === 1 ||
            settings?.start_minimized === 'true';

          setStartMinimized(isMinimized);

          const dbAutoStart =
            settings?.auto_start === true ||
            settings?.auto_start === 1 ||
            settings?.auto_start === 'true';

          if (dbAutoStart !== isSystemAutostart) {
            await updateSetting('auto_start', isSystemAutostart);
          }
        }
      } catch (error) {
        console.error('Failed to initialize system settings: ', error);
      }
    };

    initSystemSettings();
  }, []);

  const handleToggleAutoStart = async (e) => {
    const isChecked = e.target.checked;

    try {
      await setAutostart(isChecked);

      const actualStatus = await checkIsAutostartEnabled();
      setAutoStart(actualStatus);

      await updateSetting('auto_start', actualStatus);

      if (!actualStatus) {
        setStartMinimized(false);
        await updateSetting('start_minimized', false);
      }
    } catch (error) {
      console.error('Failed to update autostart settings: ', error);

      const actualStatus = await checkIsAutostartEnabled();
      setAutoStart(actualStatus);
    }
  };

  const handleToggleStartMinimized = async (e) => {
    const isChecked = e.target.checked;
    setStartMinimized(isChecked);

    try {
      await updateSetting('start_minimized', isChecked);
    } catch (error) {
      console.error('Failed to update start_minimized: ', error);
      setStartMinimized(!isChecked);
    }
  };

  return (
    <section className={styles.settingsCard}>
      <div className={styles.cardHeader}>
        <h3>System</h3>
        <p>Manage application behavior on your operating system.</p>
      </div>

      <div className={styles.settingRow}>
        <span>Launch on system startup</span>
        <label className={styles.switch}>
          <input
            type="checkbox"
            checked={autoStart}
            onChange={handleToggleAutoStart}
          />
          <span className={styles.slider}></span>
        </label>
      </div>

      <div
        className={clsx(styles.settingRow, { [styles.disabled]: !autoStart })}
      >
        <span>Start minimized to system tray</span>
        <label className={styles.switch}>
          <input
            type="checkbox"
            checked={startMinimized}
            onChange={handleToggleStartMinimized}
            disabled={!autoStart}
          />
          <span className={styles.slider}></span>
        </label>
      </div>
    </section>
  );
}

export default System;
