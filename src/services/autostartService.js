import { disable, enable, isEnabled } from '@tauri-apps/plugin-autostart';

export const checkIsAutostartEnabled = async () => {
  try {
    return await isEnabled();
  } catch (error) {
    console.error('Failed to check autostart status: ', error);
    return false;
  }
};

export const setAutostart = async (enableState) => {
  try {
    if (enableState) {
      await enable();
    } else {
      await disable();
    }
  } catch (error) {
    console.error('Failed to set autostart: ', error);
  }
};
