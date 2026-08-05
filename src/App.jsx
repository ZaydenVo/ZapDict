import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { publicRoutes } from './routes';
import MainLayout from './layouts/MainLayout/MainLayout';
import { Fragment, useEffect } from 'react';
import { useTheme } from './Provider/ThemeProvider/ThemeProvider';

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
