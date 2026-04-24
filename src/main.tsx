import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/**
 * FIX: Error "Cannot set property fetch of #<Window> which has only a getter"
 * This happens when libraries try to polyfill fetch in a restricted iframe.
 */
try {
  const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
  if (descriptor && !descriptor.set && descriptor.configurable) {
    const originalFetch = window.fetch;
    Object.defineProperty(window, 'fetch', {
      configurable: true,
      enumerable: true,
      get: () => originalFetch,
      set: () => {
        /* Prevent overwriting protected fetch */
      },
    });
  }
} catch (e) {
  // Silent fail if browser blocks property re-definition
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
