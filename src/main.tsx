import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import './utils/consoleHelper'; // Debug helper for development

// Add global error handler
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// Function to show loading error
function showError(error: any) {
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <div style="background: white; padding: 40px; border-radius: 16px; max-width: 600px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04);">
          <div style="text-align: center; margin-bottom: 20px;">
            <div style="font-size: 64px;">⚠️</div>
          </div>
          <h1 style="color: #1f2937; margin: 0 0 10px 0; font-size: 24px; font-weight: 700;">App Loading Error</h1>
          <p style="color: #6b7280; margin: 0 0 20px 0; font-size: 16px;">The Wassel app encountered an error while loading.</p>
          
          <details style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <summary style="cursor: pointer; font-weight: 600; color: #374151; margin-bottom: 10px;">Error Details</summary>
            <pre style="margin: 10px 0 0 0; overflow: auto; font-size: 12px; color: #dc2626; font-family: monospace;">${error?.toString() || 'Unknown error'}</pre>
          </details>

          <div style="display: flex; gap: 10px;">
            <button onclick="window.location.reload()" style="flex: 1; padding: 12px 24px; font-size: 16px; font-weight: 600; background: #4F46E5; color: white; border: none; border-radius: 8px; cursor: pointer;">
              Reload Page
            </button>
            <button onclick="localStorage.clear(); window.location.reload()" style="flex: 1; padding: 12px 24px; font-size: 16px; font-weight: 600; background: #6b7280; color: white; border: none; border-radius: 8px; cursor: pointer;">
              Clear Cache & Reload
            </button>
          </div>

          <p style="margin-top: 20px; color: #9ca3af; font-size: 14px; text-align: center;">
            If the problem persists, please contact support@wassel.com
          </p>
        </div>
      </div>
    `;
  }
}

// Try to render the app with error handling
try {
  const rootElement = document.getElementById('root');
  
  if (!rootElement) {
    throw new Error('Root element not found');
  }

  console.log('🚀 Starting Wassel app...');
  console.log('Environment check:', {
    hasGoogleMaps: !!import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    hasStripe: !!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
    hasSupabase: !!import.meta.env.VITE_SUPABASE_ANON_KEY,
    nodeEnv: import.meta.env.MODE,
  });

  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  console.log('✅ Wassel app started successfully');
} catch (error) {
  console.error('❌ Failed to start Wassel app:', error);
  showError(error);
}