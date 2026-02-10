import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';

// Simple test to see if basic React works
function TestApp() {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      flexDirection: 'column',
      gap: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ fontSize: '48px' }}>✅</div>
      <h1 style={{ fontSize: '32px', margin: 0 }}>Wassel Loading Test</h1>
      <p style={{ fontSize: '18px', color: '#666' }}>If you see this, React is working!</p>
      <button 
        onClick={() => {
          console.log('Button clicked!');
          console.log('Environment variables:', {
            googleMaps: !!import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
            stripe: !!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
            supabase: !!import.meta.env.VITE_SUPABASE_ANON_KEY,
          });
          alert('Check the browser console for environment variable status');
        }}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          background: '#4F46E5',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Test Environment Variables
      </button>
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ color: '#888', fontSize: '14px' }}>Loading full app in 3 seconds...</p>
      </div>
    </div>
  );
}

// Try to load the full app after a delay
setTimeout(async () => {
  try {
    console.log('Loading full Wassel app...');
    const { default: App } = await import('./App');
    
    const root = document.getElementById('root');
    if (root) {
      ReactDOM.createRoot(root).render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
    }
  } catch (error) {
    console.error('Error loading full app:', error);
    document.body.innerHTML += `
      <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(255,0,0,0.1); display: flex; align-items: center; justify-content: center; padding: 20px;">
        <div style="background: white; padding: 30px; border-radius: 12px; max-width: 600px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #dc2626; margin-top: 0;">❌ Error Loading App</h2>
          <p style="color: #666;">The app failed to load. Check the browser console for details.</p>
          <pre style="background: #f3f4f6; padding: 15px; border-radius: 6px; overflow: auto; font-size: 12px;">${error}</pre>
        </div>
      </div>
    `;
  }
}, 3000);

// Initial render
const root = document.getElementById('root');
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <TestApp />
    </React.StrictMode>
  );
}
