import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ReactQueryProvider, ThemeProvider } from './providers';
import { initApiAuth } from './utils/initApiAuth';
import './index.css';
import App from './App.tsx';

initApiAuth();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ReactQueryProvider>
        <App />
      </ReactQueryProvider>
    </ThemeProvider>
  </StrictMode>
);
