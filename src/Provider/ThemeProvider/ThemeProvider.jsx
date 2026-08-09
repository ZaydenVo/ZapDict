import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getSettings } from '~/services/settingsService';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [userTheme, setUserTheme] = useState('light');
  const [isLightMode, setIsLightMode] = useState(true);

  useEffect(() => {
    const getCurrentTheme = async () => {
      try {
        const settings = await getSettings();
        setUserTheme(settings?.theme ?? 'light');
      } catch (error) {
        console.error('Error fetching theme from database: ', error);
        setUserTheme('light');
      }
    };
    getCurrentTheme();
  }, []);

  useEffect(() => {
    const systemSettingQuery = window.matchMedia(
      '(prefers-color-scheme: light)',
    );

    const updateTheme = () => {
      if (userTheme === 'light') {
        setIsLightMode(true);
      } else if (userTheme === 'dark') {
        setIsLightMode(false);
      } else {
        setIsLightMode(systemSettingQuery.matches);
      }
    };
    updateTheme();

    if (userTheme === 'system') {
      systemSettingQuery.addEventListener('change', updateTheme);
    }

    return () => {
      systemSettingQuery.removeEventListener('change', updateTheme);
    };
  }, [userTheme]);

  const value = useMemo(
    () => ({ userTheme, setUserTheme, isLightMode }),
    [userTheme, isLightMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;

export const useTheme = () => useContext(ThemeContext);
