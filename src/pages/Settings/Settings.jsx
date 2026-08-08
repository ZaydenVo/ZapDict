import styles from './Settings.module.scss';

import { Appearance } from './components/Appearance';
import { SmartReminder } from './components/SmartReminder';
import { System } from './components/System';

function Settings() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>Settings</header>

      <div className={styles.settingsContent}>
        <Appearance />
        <SmartReminder />
        <System />
      </div>
    </div>
  );
}

export default Settings;
