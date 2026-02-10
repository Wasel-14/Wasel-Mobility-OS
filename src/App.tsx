import { InstallPWA } from './components/InstallPWA';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AIProvider } from './contexts/AIContext';
import { Toaster } from './components/ui/sonner';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HealthIndicator } from './components/HealthIndicator';
import { VoiceAssistant } from './components/advanced/VoiceAssistant';
import { FloatingActionButton } from './components/premium/FloatingActionButton';
import { CookieConsent } from './components/CookieConsent';
import { useEffect } from 'react';

// Conditional service initialization
let sentryContext: any = null;
let pushNotificationService: any = null;
let backgroundJobService: any = null;
let monitoringService: any = null;

// Initialize services only if environment is configured
const initializeServices = async () => {
  try {
    // Initialize Sentry (only in production with DSN)
    if (import.meta.env.PROD && import.meta.env.VITE_SENTRY_DSN) {
      const { initializeSentry } = await import('./utils/sentry');
      sentryContext = initializeSentry();
    }

    // Initialize push notifications (only if Firebase is configured)
    if (import.meta.env.VITE_FIREBASE_PROJECT_ID) {
      const { pushNotificationService: pns } = await import('./services/pushNotifications');
      pushNotificationService = pns;
      await pns.initialize().catch(console.error);
    }

    // Initialize background jobs (only in production with Supabase)
    if (import.meta.env.PROD && import.meta.env.VITE_SUPABASE_URL) {
      const { backgroundJobService: bjs } = await import('./services/backgroundJobs');
      backgroundJobService = bjs;
      bjs.startProcessing();
    }

    // Initialize monitoring (only in production)
    if (import.meta.env.PROD) {
      const { monitoringService: ms } = await import('./utils/monitoring');
      monitoringService = ms;
      ms.startHealthChecks();
    }
  } catch (error) {
    console.error('Failed to initialize services:', error);
  }
};

// Auto-initialize
if (typeof window !== 'undefined') {
  initializeServices();
}

export default function App() {
  useEffect(() => {
    // Track page view only if monitoring is initialized
    if (monitoringService) {
      monitoringService.trackPageLoad(window.location.pathname);
    }
  }, []);

  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <AIProvider>
            <InstallPWA />
            <Toaster />
            <HealthIndicator />
            <VoiceAssistant />
            <FloatingActionButton />
            <CookieConsent />
            <RouterProvider router={router} />
          </AIProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}