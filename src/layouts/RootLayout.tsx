import { Outlet } from 'react-router';
import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { VoiceAssistant } from '../components/advanced/VoiceAssistant';
import { FloatingActionButton } from '../components/premium/FloatingActionButton';
import { InstallPWA } from '../components/InstallPWA';
import { HealthIndicator } from '../components/HealthIndicator';
import { Toaster } from '../components/ui/sonner';
import { useNavigate } from 'react-router';

export function RootLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    // Convert old page names to new routes
    const routeMap: Record<string, string> = {
      'dashboard': '/app/dashboard',
      'find-ride': '/app/find-ride',
      'carpool': '/app/find-ride',
      'offer-ride': '/app/offer-ride',
      'my-trips': '/app/my-trips',
      'recurring': '/app/recurring',
      'scheduled-trips': '/app/scheduled-trips',
      'messages': '/app/messages',
      'profile': '/app/profile',
      'settings': '/app/settings',
      'notifications': '/app/notifications',
      'favorites': '/app/favorites',
      'payments': '/app/payments',
      'payment-methods': '/app/payment-methods',
      'payment-methods-enhanced': '/app/payment-methods-enhanced',
      'payment-gateways': '/app/payment-gateways',
      'analytics': '/app/analytics',
      'trips-analytics-dashboard': '/app/trips-analytics-dashboard',
      'market-analysis': '/app/market-analysis',
      'gap-analysis': '/app/gap-analysis',
      'super-app-completion': '/app/super-app-completion',
      'business': '/app/business',
      'driver-earnings': '/app/driver-earnings',
      'referrals': '/app/referrals',
      'safety': '/app/safety',
      'verification': '/app/verification',
      'dispute-center': '/app/dispute-center',
      'package-delivery': '/app/services/delivery',
      'car-rentals': '/app/services/car-rentals',
      'motorcycles': '/app/services/motorcycles',
      'scooters': '/app/services/scooters',
      'luxury': '/app/services/luxury',
      'chauffeur': '/app/services/chauffeur',
      'on-demand-chauffeur': '/app/services/chauffeur',
      'shuttle': '/app/services/shuttle',
      'public-bus': '/app/services/public-bus',
      'medical': '/app/services/medical',
      'school': '/app/services/school',
      'pets': '/app/services/pets',
      'gifts': '/app/services/gifts',
      'gift-transport': '/app/services/gifts',
      'freight': '/app/services/freight',
      'admin-dashboard': '/app/admin',
      'trip-injection': '/app/admin/trip-injection',
      'city-launch-tracker': '/app/admin/city-launch-tracker',
      'real-time-operations': '/app/admin/real-time-operations',
      'financial-overview': '/app/admin/financial-overview',
      'driver-performance': '/app/admin/driver-performance',
      'rider-behavior': '/app/admin/rider-behavior',
      'supply-demand': '/app/admin/supply-demand',
      'customer-support': '/app/admin/customer-support',
      'marketing-performance': '/app/admin/marketing-performance',
      'fraud-detection': '/app/admin/fraud-detection',
      'safety-incidents': '/app/admin/safety-incidents',
      'competitive-intelligence': '/app/admin/competitive-intelligence',
      'product-analytics': '/app/admin/product-analytics',
      'regulatory-compliance': '/app/admin/regulatory-compliance',
      'legal-compliance': '/app/admin/legal-compliance',
      'qa-testing': '/app/admin/qa-testing',
      'ride-social': '/app/premium/social',
      'social-hub': '/app/premium/social-hub',
      'gamification-hub': '/app/premium/gamification',
      'ride-prediction-ai': '/app/premium/ai-prediction',
      'enhanced-carbon-tracking': '/app/premium/carbon-tracking',
      'in-ride-entertainment': '/app/premium/entertainment',
      'ar-navigation-pro': '/app/premium/ar-navigation',
      'advanced-voice-commands': '/app/premium/voice-commands',
      'driver-credit-dashboard': '/app/premium/driver-credit',
      'subscriptions': '/app/revenue/subscriptions',
      'dynamic-pricing': '/app/revenue/dynamic-pricing',
      'marketplace-ads': '/app/revenue/marketplace-ads',
      'loyalty-rewards': '/app/revenue/loyalty-rewards',
      'carbon-offset': '/app/revenue/carbon-offset',
      'terms-of-service': '/app/legal/terms',
    };

    const route = routeMap[page] || `/app/${page}`;
    navigate(route);
    setIsSidebarOpen(false);
  };

  return (
    <>
      <InstallPWA />
      <Toaster />
      <HealthIndicator />
      
      {/* Voice Assistant */}
      <VoiceAssistant />
      
      {/* Floating Action Button */}
      <FloatingActionButton
        onBookRide={() => navigate('/app/find-ride')}
        onBookDelivery={() => navigate('/app/services/delivery')}
        onScheduleTrip={() => navigate('/app/scheduled-trips')}
        onCorporateBooking={() => navigate('/app/business')}
      />
      
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        {/* Sidebar */}
        <Sidebar
          currentPage={window.location.pathname.replace('/app/', '')}
          onNavigate={handleNavigate}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
            onNavigate={handleNavigate}
            isSidebarOpen={isSidebarOpen}
          />

          <main className="flex-1 overflow-y-auto p-3 sm:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
