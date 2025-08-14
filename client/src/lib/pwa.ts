// Progressive Web App utilities
// Handles service worker registration and offline detection

// Register service worker for offline functionality
export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
          
          // Check for updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  // New content available, notify user
                  if (confirm('New version available! Reload to update?')) {
                    window.location.reload();
                  }
                }
              });
            }
          });
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    });
  }
}

// Check if user is online/offline
export function isOnline(): boolean {
  return navigator.onLine;
}

// Listen for online/offline status changes
export function setupOfflineDetection(callback: (isOnline: boolean) => void) {
  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);
  
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  // Return cleanup function
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

// Cache menu data for offline use
export async function cacheMenuData() {
  if ('caches' in window) {
    try {
      const cache = await caches.open('kz-liquor-v1');
      const response = await fetch('/api/menu');
      if (response.ok) {
        await cache.put('/api/menu', response.clone());
        console.log('Menu data cached for offline use');
      }
    } catch (error) {
      console.error('Failed to cache menu data:', error);
    }
  }
}