import { useState } from 'react';
import { Toaster } from 'sonner@2.0.3';

// Contexts
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AIProvider } from './contexts/AIContext';

// Core Components
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { InstallPWA } from './components/InstallPWA';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';

// Dashboard & Profile
import { EnhancedDashboard } from './components/premium/EnhancedDashboard';
import { EnhancedUserProfile } from './components/EnhancedUserProfile';

// Ride Features
import { OfferRide } from './components/OfferRide';
import { RideBooking } from './components/RideBooking';
import { MyTrips } from './components/MyTrips';
import { RecurringTrips } from './components/RecurringTrips';
import { ScheduledTrips } from './components/ScheduledTrips';

// Services
import { LogisticsHub } from './components/LogisticsHub';
import { SpecialCareHub } from './components/SpecialCareHub';
import { EducationCommute } from './components/EducationCommute';
import { HealthServices } from './components/HealthServices';
import { LifestyleServices } from './components/LifestyleServices';
import { LuxuryRides } from './components/LuxuryRides';
import { GiftTransport } from './components/GiftTransport';
import { PublicBus } from './components/PublicBus';
import { ElderlyCare } from './components/ElderlyCare';

// Communication & Social
import { Messages } from './components/Messages';
import { RideSocial } from './components/social/RideSocial';

// Payments
import { Payments } from './components/Payments';
import { PaymentMethods } from './components/PaymentMethods';
import { PaymentMethodsEnhanced } from './components/PaymentMethodsEnhanced';
import { PaymentGateways } from './components/PaymentGateways';
import { DriverEarnings } from './components/DriverEarnings';

// Analytics Dashboards
import { TripAnalytics } from './components/TripAnalytics';
import { TripsAnalyticsDashboard } from './components/TripsAnalyticsDashboard';
import { MarketAnalysisDashboard } from './components/MarketAnalysisDashboard';
import { GapAnalysisDashboard } from './components/GapAnalysisDashboard';

// Admin Dashboards
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SmartRouteIntelligenceDashboard } from './components/admin/SmartRouteIntelligenceDashboard';
import { TripInjectionDashboard } from './components/admin/TripInjectionDashboard';
import { CityLaunchTracker } from './components/admin/CityLaunchTracker';
import { RealTimeOperationsDashboard } from './components/admin/RealTimeOperationsDashboard';
import { FinancialDashboard } from './components/admin/FinancialDashboard';
import { DriverPerformanceDashboard } from './components/admin/DriverPerformanceDashboard';
import { RiderBehaviorDashboard } from './components/admin/RiderBehaviorDashboard';
import { SupplyDemandDashboard } from './components/admin/SupplyDemandDashboard';
import { CustomerSupportDashboard } from './components/admin/CustomerSupportDashboard';
import { MarketingDashboard } from './components/admin/MarketingDashboard';
import { FraudDetectionDashboard } from './components/admin/FraudDetectionDashboard';
import { SafetyIncidentsDashboard } from './components/admin/SafetyIncidentsDashboard';
import { CompetitiveIntelligenceDashboard } from './components/admin/CompetitiveIntelligenceDashboard';
import { ProductAnalyticsDashboard } from './components/admin/ProductAnalyticsDashboard';
import { RegulatoryComplianceDashboard } from './components/admin/RegulatoryComplianceDashboard';

// Settings & Management
import { Settings } from './components/Settings';
import { NotificationCenter } from './components/NotificationCenter';
import { SafetyCenter } from './components/SafetyCenter';
import { VerificationCenter } from './components/VerificationCenter';
import { ReferralProgram } from './components/ReferralProgram';
import { BusinessAccounts } from './components/BusinessAccounts';
import { DisputeCenter } from './components/DisputeCenter';
import { Favorites } from './components/Favorites';

// Legal
import { TermsOfService } from './components/legal/TermsOfService';
import { PrivacyPolicy } from './components/legal/PrivacyPolicy';

// Revenue Features
import { SubscriptionPlans } from './components/revenue/SubscriptionPlans';
import { DynamicPricing } from './components/revenue/DynamicPricing';
import { MarketplaceAds } from './components/revenue/MarketplaceAds';
import { LoyaltyRewards } from './components/revenue/LoyaltyRewards';
import { CarbonOffset } from './components/revenue/CarbonOffset';

// Advanced Features
import { VoiceAssistant } from './components/advanced/VoiceAssistant';
import { FloatingActionButton } from './components/premium/FloatingActionButton';
import { EmergencySOS } from './components/EmergencySOS';
import { ServiceTabs } from './components/ServiceTabs';

// Demo Components
import { LogoAnimationDemo } from './components/LogoAnimationDemo';
import { SystemHealthCheck } from './components/SystemHealthCheck';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('signup');

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If not logged in, show Landing Page or Auth Page
  if (!user) {
    if (showAuthPage) {
      return (
        <>
          <Toaster />
          <AuthPage 
            initialTab={authTab} 
            onBack={() => setShowAuthPage(false)} 
            onSuccess={() => {
              // AuthContext will automatically update user state
              // No need to manually navigate
            }} 
          />
        </>
      );
    }

    return (
      <>
        <Toaster />
        <LandingPage 
          onLogin={() => {
            setAuthTab('login');
            setShowAuthPage(true);
          }}
          onGetStarted={() => {
            setAuthTab('signup');
            setShowAuthPage(true);
          }}
        />
      </>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <EnhancedDashboard onNavigate={setCurrentPage} />;
      case 'offer-ride':
        return <OfferRide />;
      case 'my-trips':
        return <MyTrips />;
      case 'recurring':
        return <RecurringTrips />;
      case 'messages':
        return <Messages />;
      case 'favorites':
        return <Favorites />;
      case 'payments':
        return <Payments />;
      case 'analytics':
        return <TripAnalytics onNavigate={setCurrentPage} />;
      case 'trips-analytics-dashboard':
        return <TripsAnalyticsDashboard onNavigate={setCurrentPage} />;
      case 'market-analysis':
        return <MarketAnalysisDashboard />;
      case 'gap-analysis':
        return <GapAnalysisDashboard />;
      case 'trip-injection':
        return <TripInjectionDashboard />;
      case 'city-launch-tracker':
        return <CityLaunchTracker />;
      case 'real-time-operations':
        return <RealTimeOperationsDashboard />;
      case 'financial-overview':
        return <FinancialDashboard />;
      case 'driver-performance':
        return <DriverPerformanceDashboard />;
      case 'rider-behavior':
        return <RiderBehaviorDashboard />;
      case 'supply-demand':
        return <SupplyDemandDashboard />;
      case 'customer-support':
        return <CustomerSupportDashboard />;
      case 'marketing-performance':
        return <MarketingDashboard />;
      case 'fraud-detection':
        return <FraudDetectionDashboard />;
      case 'safety-incidents':
        return <SafetyIncidentsDashboard />;
      case 'competitive-intelligence':
        return <CompetitiveIntelligenceDashboard />;
      case 'product-analytics':
        return <ProductAnalyticsDashboard />;
      case 'regulatory-compliance':
        return <RegulatoryComplianceDashboard />;
      case 'safety':
        return <SafetyCenter />;
      case 'verification':
        return <VerificationCenter />;
      case 'settings':
        return <Settings />;
      case 'notifications':
        return <NotificationCenter />;
      case 'profile':
        return <EnhancedUserProfile onNavigate={setCurrentPage} />;
      case 'referrals':
        return <ReferralProgram />;
      case 'business':
        return <BusinessAccounts />;
      case 'package-delivery': // Delivery
      case 'logistics': 
        return <LogisticsHub />;
        
      case 'find-ride':
      case 'carpool':
      case 'ride-booking':
        return <RideBooking />;

      case 'special-care':
      case 'pets':
        return <SpecialCareHub />;

      case 'education':
      case 'school':
        return <EducationCommute />;

      case 'health':
      case 'medical':
        return <HealthServices />;

      case 'lifestyle':
      case 'eco':
      case 'tourist':
        return <LifestyleServices />;

      // Legacy fallback or direct links
      case 'luxury': // Luxury Rides
        return <LuxuryRides />;
      case 'gift-transport': // Gift Transport
        return <GiftTransport />;
      case 'public-bus': // Public Bus
        return <PublicBus />;
      case 'driver-earnings':
        return <DriverEarnings />;
      case 'dispute-center':
        return <DisputeCenter />;
      case 'payment-methods':
        return <PaymentMethods />;
      case 'payment-methods-enhanced':
        return <PaymentMethodsEnhanced />;
      case 'payment-gateways':
        return <PaymentGateways />;
      case 'scheduled-trips':
        return <ScheduledTrips />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'smart-route-intelligence':
        return <SmartRouteIntelligenceDashboard />;
      case 'logo-demo':
        return <LogoAnimationDemo />;
      case 'health-check':
        return <SystemHealthCheck />;
      case 'terms-of-service':
        return <TermsOfService />;
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'ride-social':
        return <RideSocial />;
      // Revenue features
      case 'subscriptions':
        return <SubscriptionPlans />;
      case 'dynamic-pricing':
        return <DynamicPricing />;
      case 'marketplace-ads':
        return <MarketplaceAds />;
      case 'loyalty-rewards':
        return <LoyaltyRewards />;
      case 'carbon-offset':
        return <CarbonOffset />;
      // New components (2026-01-29)
      case 'emergency-sos':
        return <EmergencySOS />;
      case 'service-tabs':
        return <ServiceTabs />;
      case 'elderly-care':
        return <ElderlyCare />;
      default:
        return <EnhancedDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      <InstallPWA />
      <Toaster />
      
      {/* Voice Assistant */}
      <VoiceAssistant />
      
      {/* Floating Action Button */}
      <FloatingActionButton
        onBookRide={() => setCurrentPage('find-ride')}
        onBookDelivery={() => setCurrentPage('package-delivery')}
        onScheduleTrip={() => setCurrentPage('scheduled-trips')}
        onCorporateBooking={() => setCurrentPage('business')}
      />
      
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        {/* Sidebar */}
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
            onNavigate={setCurrentPage}
            isSidebarOpen={isSidebarOpen}
          />

          <main className="flex-1 overflow-y-auto p-3 sm:p-6">
            {renderPage()}
          </main>
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <AIProvider>
            <AppContent />
          </AIProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}