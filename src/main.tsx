import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/lora/500.css';
import '@fontsource/lora/400-italic.css';
import '@fontsource/amiri/400.css';
import '@fontsource/amiri-quran/400.css';
import './styles/tokens.css';
import './styles/global.css';
import './styles/animations.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const existingHtml = rootElement.innerHTML.trim();
const isPlaceholder = existingHtml === '' || existingHtml === '<!--app-html-->';

if (isPlaceholder) {
  createRoot(rootElement).render(app);
} else {
  hydrateRoot(rootElement, app);
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Offline support is best-effort; ignore registration failures.
    });
  });
}
