import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import GlobalStyles from './components/GlobalStyles';
import AppProvider from './Provider';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GlobalStyles>
      <AppProvider>
        <App />
      </AppProvider>
    </GlobalStyles>
  </React.StrictMode>,
);
