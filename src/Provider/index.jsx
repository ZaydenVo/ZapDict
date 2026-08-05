import ThemeProvider from './ThemeProvider/ThemeProvider';

function AppProvider({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

export default AppProvider;
