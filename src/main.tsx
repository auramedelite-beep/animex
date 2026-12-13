import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';
import App from './App';
import './index.css';

async function bootstrap() {
  if (Capacitor.isNativePlatform()) {
    await CapacitorUpdater.notifyAppReady();
    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((registration) => registration.unregister()));
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((cacheName) => caches.delete(cacheName)));
      } catch (error) {
        console.error('Could not clear the old native service worker cache.', error);
      }
    }
  } else if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      if (import.meta.env.DEV) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((registration) => registration.unregister());
        });
      } else {
        navigator.serviceWorker
          .register('/sw.js')
          .then((registration) => registration.update())
          .catch((error) => console.error('Could not update the web service worker.', error));
      }
    });
  }

  const root = document.getElementById('root');
  if (!root) throw new Error('The app root element is missing.');

  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

void bootstrap();
