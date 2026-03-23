// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// ==================== PERFORMANCE MONITORING ====================

// Report Web Vitals (optional)
const reportWebVitals = (metric) => {
  // Send to analytics
  console.log(metric);
  
  // You can send to Google Analytics, etc.
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
};

// ==================== ERROR HANDLING ====================

// Global error handler
const handleGlobalError = (error, errorInfo) => {
  console.error('Global error caught:', error, errorInfo);
  
  // Send to error tracking service
  if (window.errorTracking) {
    window.errorTracking.captureException(error, { extra: errorInfo });
  }
  
  // You can show a user-friendly error message
  const rootElement = document.getElementById('root');
  if (rootElement && !rootElement.hasChildNodes()) {
    rootElement.innerHTML = `
      <div style="
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        background: black;
        color: white;
        font-family: system-ui, -apple-system, sans-serif;
        text-align: center;
        padding: 20px;
      ">
        <div>
          <h1 style="color: #D4AF37; margin-bottom: 16px;">Something went wrong</h1>
          <p style="margin-bottom: 24px;">We're sorry for the inconvenience. Please try refreshing the page.</p>
          <button 
            onclick="window.location.reload()"
            style="
              background: linear-gradient(135deg, #D4AF37, #B8860B);
              color: black;
              border: none;
              padding: 12px 24px;
              border-radius: 9999px;
              font-weight: 600;
              cursor: pointer;
            "
          >
            Refresh Page
          </button>
        </div>
      </div>
    `;
  }
};

// Set up error handling
window.addEventListener('error', (event) => {
  handleGlobalError(event.error, { source: event.filename, line: event.lineno });
});

window.addEventListener('unhandledrejection', (event) => {
  handleGlobalError(event.reason, { type: 'unhandled rejection' });
});

// ==================== SERVICE WORKER REGISTRATION ====================

// Register service worker for PWA (optional)
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// ==================== APP INITIALIZATION ====================

// Add performance marks
if (process.env.NODE_ENV === 'development') {
  performance.mark('app-start');
}

// Initialize app
const initApp = () => {
  const rootElement = document.getElementById('root');
  
  if (!rootElement) {
    console.error('Root element not found');
    return;
  }
  
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  
  // Performance marking
  if (process.env.NODE_ENV === 'development') {
    performance.mark('app-rendered');
    performance.measure('app-startup', 'app-start', 'app-rendered');
    console.log(performance.getEntriesByType('measure'));
  }
};

// Start app
initApp();

// ==================== HOT MODULE REPLACEMENT ====================

// Enable HMR for development
if (import.meta.hot) {
  import.meta.hot.accept('./App', (newApp) => {
    console.log('Hot reloading App component');
    initApp();
  });
}

// ==================== EXPORT FOR TESTING ====================

export { reportWebVitals };