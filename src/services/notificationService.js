import {
  isPermissionGranted,
  requestPermission,
  sendNotification,
} from '@tauri-apps/plugin-notification';
import { getRandomNotebookWord } from './dictionaryService';

let reminderTimer = null;

export const triggerWordReminder = async () => {
  try {
    let granted = await isPermissionGranted();
    if (!granted) {
      const permission = await requestPermission();
      granted = permission === 'granted';
    }

    if (!granted) return;

    const wordData = await getRandomNotebookWord();

    if (wordData) {
      const formattedMeaning = wordData.description
        ? wordData.description.split(';')[0]
        : 'No description';

      sendNotification({
        title: `${wordData.word} ${wordData.pronounce ? `[${wordData.pronounce}]` : ''}`,
        body: `${formattedMeaning}`,
      });
    }
  } catch (error) {
    console.error('Failed to send reminder notification:', error);
  }
};

export const startSmartReminder = (intervalMinutes = 30) => {
  stopSmartReminder();

  const intervalMs = intervalMinutes * 60 * 1000;
  reminderTimer = setInterval(() => {
    triggerWordReminder();
  }, intervalMs);
};

export const stopSmartReminder = () => {
  if (reminderTimer) {
    clearInterval(reminderTimer);
    reminderTimer = null;
  }
};
