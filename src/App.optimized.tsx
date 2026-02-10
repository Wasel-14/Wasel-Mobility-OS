import { InstallPWA } from './components/InstallPWA';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AIProvider } from './contexts/AIContext';
import { Toaster } from './components/ui/sonner';
import { useState, useEffect, lazy, Suspense } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HealthIndicator } from './components/HealthIndicator';

// ============================================================================
// CRITICAL PATH - Load immediately
// ============================================================================
import { AuthPage } from './components/AuthPage';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

// ============================================================================
// LAZY LOADED COMPONENTS - Load on demand
// ============================================================================

// Core Features
const Dashboard = lazy(() => import('./components/Dashboard'));
const EnhancedDashboard = lazy(() => import('./components/premium/EnhancedDashboard'));
const FindRide = lazy(() => import('./components/FindRide'));
const OfferRide = lazy(() => import('./components/OfferRide'));
const MyTrips = lazy(() => import('./components/MyTrips'));

// Secondary Features
const RecurringTrips = lazy(() => import('./components/RecurringTrips'));
const Messages = lazy(() => import('./components/Messages'));
const Favorites = lazy(() => import('./components/Favorites'));
const Payments = lazy(() => import('./components/Payments'));
const TripAnalytics = lazy(() => import('./components/TripAnalytics'));

// Analytics Dashboards
const TripsAnalyticsDashboard = lazy(() => import('./components/TripsAnalyticsDashboard'));
const MarketAnalysisDashboard = lazy(() => import('./components/MarketAnalysisDashboard'));
const GapAnalysisDashboard = lazy(() => import('./components/GapAnalysisDashboard'));
const SuperAppCompletionDashboard = lazy(() => import('./components/SuperAppCompletionDashboard'));

// Admin Dashboards - Heavy, only load when needed
const TripInjectionDashboard = lazy(() => import('./components/admin/TripInjectionDashboard'));
const CityLaunchTracker = lazy(() => import('./components/admin/CityLaunchTracker'));
const RealTimeOperationsDashboard = lazy(() => import('./components/admin/RealTimeOperationsDashboard'));
const FinancialDashboard = lazy(() => import('./components/admin/FinancialDashboard'));
const DriverPerformanceDashboard = lazy(() => import('./components/admin/DriverPerformanceDashboard'));
const RiderBehaviorDashboard = lazy(() => import('./components/admin/RiderBehaviorDashboard'));
const SupplyDemandDashboard = lazy(() => import('./components/admin/SupplyDemandDashboard'));
const CustomerSupportDashboard = lazy(() => import('./components/admin/CustomerSupportDashboard'));
const MarketingDashboard = lazy(() => import('./components/admin/MarketingDashboard'));
const FraudDetectionDashboard = lazy(() => import('./components/admin/FraudDetectionDashboard'));
const SafetyIncidentsDashboard = lazy(() => import('./components/admin/SafetyIncidentsDashboard'));
const CompetitiveIntelligenceDashboard = lazy(() => import('./components/admin/CompetitiveIntelligenceDashboard'));
const ProductAnalyticsDashboard = lazy(() => import('./components/admin/ProductAnalyticsDashboard'));
const RegulatoryComplianceDashboard = lazy(() => import('./components/admin/RegulatoryComplianceDashboard'));
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const LegalComplianceValidator = lazy(() => import('./components/admin/LegalComplianceValidator'));
const QATestingDashboard = lazy(() => import('./components/admin/QATestingDashboard'));

// User Management
const SafetyCenter = lazy(() => import('./components/SafetyCenter'));
const VerificationCenter = lazy(() => import('./components/VerificationCenter'));
const VerificationCenterEnhanced = lazy(() => import('./components/VerificationCenterEnhanced'));
const Settings = lazy(() => import('./components/Settings'));
const NotificationCenter = lazy(() => import('./components/NotificationCenter'));
const UserProfile = lazy(() => import('./components/UserProfile'));
const EnhancedUserProfile = lazy(() => import('./components/EnhancedUserProfile'));
const ReferralProgram = lazy(() => import('./components/ReferralProgram'));
const BusinessAccounts = lazy(() => import('./components/BusinessAccounts'));

// Transport Services
const PackageDelivery = lazy(() => import('./components/PackageDelivery'));
const DriverEarnings = lazy(() => import('./components/DriverEarnings'));
const DisputeCenter = lazy(() => import('./components/DisputeCenter'));
const PaymentMethods = lazy(() => import('./components/PaymentMethods'));
const PaymentMethodsEnhanced = lazy(() => import('./components/PaymentMethodsEnhanced'));
const PaymentGateways = lazy(() => import('./components/PaymentGateways'));
const ScheduledTrips = lazy(() => import('./components/ScheduledTrips'));
const ScooterRentals = lazy(() => import('./components/ScooterRentals'));
const FreightShipping = lazy(() => import('./components/FreightShipping'));
const PetTransport = lazy(() => import('./components/PetTransport'));
const SchoolTransport = lazy(() => import('./components/SchoolTransport'));
const MedicalTransport = lazy(() => import('./components/MedicalTransport'));
const CarRentals = lazy(() => import('./components/CarRentals'));
const ShuttleService = lazy(() => import('./components/ShuttleService'));
const LuxuryRides = lazy(() => import('./components/LuxuryRides'));
const OnDemandChauffeur = lazy(() => import('./components/chauffeur/OnDemandChauffeur'));
const GiftTransport = lazy(() => import('./components/GiftTransport'));
const MotorcycleRentals = lazy(() => import('./components/MotorcycleRentals'));
const PublicBus = lazy(() => import('./components/PublicBus'));

// Legal
const TermsOfService = lazy(() => import('./components/legal/TermsOfService'));
const PrivacyPolicy = lazy(() => import('./components/legal/PrivacyPolicy'));

// Premium Features
const SplashScreen = lazy(() => import('./components/premium/SplashScreen'));
const FloatingActionButton = lazy(() => import('./components/premium/FloatingActionButton'));

// Advanced Features
const VoiceAssistant = lazy(() => import('./components/advanced/VoiceAssistant'));
const RideSocial = lazy(() => import('./components/social/RideSocial'));
const SocialHub = lazy(() => import('./components/social/SocialHub'));
const GamificationHub = lazy(() => import('./components/gamification/GamificationHub'));
const RidePredictionAI = lazy(() => import('./components/ai/RidePredictionAI'));
const EnhancedCarbonTracking = lazy(() => import('./components/carbon/EnhancedCarbonTracking'));
const InRideEntertainment = lazy(() => import('./components/entertainment/InRideEntertainment'));
const ARNavigationPro = lazy(() => import('./components/ar/ARNavigationPro'));
const AdvancedVoiceCommands = lazy(() => import('./components/voice/AdvancedVoiceCommands'));
const DriverCreditDashboard = lazy(() => import('./components/credit/DriverCreditDashboard'));

// Revenue Features
const SubscriptionPlans = lazy(() => import('./components/revenue/SubscriptionPlans'));
const DynamicPricing = lazy(() => import('./components/revenue/DynamicPricing'));
const MarketplaceAds = lazy(() => import('./components/revenue/MarketplaceAds'));
const LoyaltyRewards = lazy(() => import('./components/revenue/LoyaltyRewards'));
const CarbonOffset = lazy(() => import('./components/revenue/CarbonOffset'));

// ============================================================================
// LOADING FALLBACK
// ============================================================================
function PageLoader() {
  return (
    <div className="flex h-full items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
      </div>
    </div>
  );
}

// ============================================================================
// APP CONTENT
// ============================================================================
function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('signup');

  // Show loading state while checking authentication
  if (loading) {
    return <PageLoader />;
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
      case 'find-ride':
      case 'carpool':
        return <FindRide />;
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
      case 'super-app-completion':
        return <SuperAppCompletionDashboard />;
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
        return <VerificationCenterEnhanced />;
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
      case 'package-delivery':
        return <PackageDelivery />;
      case 'scooters':
      case 'motorcycles':
        return <MotorcycleRentals />;
      case 'freight':
        return <FreightShipping />;
      case 'pets':
        return <PetTransport />;
      case 'school':
        return <SchoolTransport />;
      case 'medical':
        return <MedicalTransport />;
      case 'car-rentals':
        return <CarRentals />;
      case 'shuttle':
        return <ShuttleService />;
      case 'luxury':
        return <LuxuryRides />;
      case 'chauffeur':
      case 'on-demand-chauffeur':
        return <OnDemandChauffeur />;
      case 'gift-transport':
      case 'gifts':
        return <GiftTransport />;
      case 'public-bus':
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
      case 'legal-compliance':
        return <LegalComplianceValidator />;
      case 'qa-testing':
        return <QATestingDashboard />;
      case 'terms-of-service':
        return <TermsOfService />;
      case 'ride-social':
        return <RideSocial />;
      case 'social-hub':
        return <SocialHub />;
      case 'gamification-hub':
        return <GamificationHub />;
      case 'ride-prediction-ai':
        return <RidePredictionAI />;
      case 'enhanced-carbon-tracking':
        return <EnhancedCarbonTracking />;
      case 'in-ride-entertainment':
        return <InRideEntertainment />;
      case 'ar-navigation-pro':
        return <ARNavigationPro />;
      case 'advanced-voice-commands':
        return <AdvancedVoiceCommands />;
      case 'driver-credit-dashboard':
        return <DriverCreditDashboard />;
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
      default:
        return <EnhancedDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      <InstallPWA />
      <Toaster />
      <HealthIndicator />
      
      {/* Voice Assistant - Lazy loaded */}
      <Suspense fallback={null}>
        <VoiceAssistant />
      </Suspense>
      
      {/* Floating Action Button - Lazy loaded */}
      <Suspense fallback={null}>
        <FloatingActionButton
          onBookRide={() => setCurrentPage('find-ride')}
          onBookDelivery={() => setCurrentPage('package-delivery')}
          onScheduleTrip={() => setCurrentPage('scheduled-trips')}
          onCorporateBooking={() => setCurrentPage('business')}
        />
      </Suspense>
      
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
            <Suspense fallback={<PageLoader />}>
              {renderPage()}
            </Suspense>
          </main>
        </div>
      </div>
    </>
  );
}

// ============================================================================
// APP EXPORT
// ============================================================================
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
