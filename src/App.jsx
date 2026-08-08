import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { publicRoutes } from './routes';
import MainLayout from './layouts/MainLayout/MainLayout';
import { Fragment, useEffect } from 'react';
import { useTheme } from './Provider/ThemeProvider/ThemeProvider';
import { Toaster } from 'react-hot-toast';
import { getSettings } from './services/settingsService';
import { startSmartReminder } from './services/notificationService';
import { getCurrentWindow } from '@tauri-apps/api/window';

function App() {
  const { isLightMode } = useTheme();

  useEffect(() => {
    const handleInitialWindowVisibility = async () => {
      try {
        const settings = await getSettings();
        const startMinimized =
          settings?.start_minimized === true ||
          settings?.start_minimized === 'true';

        if (!startMinimized) {
          const appWindow = getCurrentWindow();
          await appWindow.show();
          await appWindow.setFocus();
        }
      } catch (error) {
        console.error('Failed to handle window visibility:', error);
      }
    };

    handleInitialWindowVisibility();
  }, []);

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('lightTheme');
    } else {
      document.documentElement.classList.remove('lightTheme');
    }
  }, [isLightMode]);

  useEffect(() => {
    const initReminder = async () => {
      const settings = await getSettings();
      if (String(settings?.reminder_enabled) === 'true') {
        const minutes = Number(settings.reminder_interval) || 30;
        startSmartReminder(minutes);
      }
    };

    initReminder();
  }, []);

  return (
    <Router>
      <div className="App">
        <Toaster
          position="bottom-right"
          reverseOrder={false}
          toastOptions={{
            duration: 2500,
            style: {
              background: 'var(--card-bg)',
              color: 'var(--text-primary)',
              border: '1px solid var(--card-border)',
              fontSize: '1.3rem',
              borderRadius: '8px',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />

        <Routes>
          {publicRoutes.map((route) => {
            const Page = route.component;
            let Layout = MainLayout;

            if (route.layout) {
              Layout = route.layout;
            } else if (route.layout == null) {
              Layout = Fragment;
            }

            return (
              <Route
                path={route.path}
                element={
                  <Layout>
                    <Page />
                  </Layout>
                }
              />
            );
          })}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
