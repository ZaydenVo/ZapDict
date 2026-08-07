import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { publicRoutes } from './routes';
import MainLayout from './layouts/MainLayout/MainLayout';
import { Fragment, useEffect } from 'react';
import { useTheme } from './Provider/ThemeProvider/ThemeProvider';
import { Toaster } from 'react-hot-toast';

function App() {
  const { isLightMode } = useTheme();

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('lightTheme');
    } else {
      document.documentElement.classList.remove('lightTheme');
    }
  }, [isLightMode]);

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
