import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { registerSW } from 'virtual:pwa-register';

// Register service worker for PWA functionality
registerSW({
  onNeedRefresh() {
    // Silent - new content available
  },
  onOfflineReady() {
    // Silent - ready for offline use
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
