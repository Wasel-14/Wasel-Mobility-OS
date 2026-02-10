import { createBrowserRouter, Navigate } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { lazy, Suspense } from 'react';
import { LoadingSpinner } from './components/LoadingSpinner';

// Lazy load components for optimal performance
const LandingPage = lazy(() => import('./components/LandingPage').then(m => ({ default: m.LandingPage })));
const AuthPage = lazy(() => import('./components/AuthPage').then(m => ({ default: m.AuthPage })));

// Core Features - Load immediately
const EnhancedDashboard = lazy(() => import('./components/premium/EnhancedDashboard').then(m => ({ default: m.EnhancedDashboard })));
const FindRide = lazy(() => import('./components/FindRide').then(m => ({ default: m.FindRide })));
const OfferRide = lazy(() => import('./components/OfferRide').then(m => ({ default: m.OfferRide })));
const MyTrips = lazy(() => import('./components/MyTrips').then(m => ({ default: m.MyTrips })));
const Messages = lazy(() => import('./components/Messages').then(m => ({ default: m.Messages })));

// User Features
const EnhancedUserProfile = lazy(() => import('./components/EnhancedUserProfile').then(m => ({ default: m.EnhancedUserProfile })));
const Settings = lazy(() => import('./components/Settings').then(m => ({ default: m.Settings })));
const NotificationCenter = lazy(() => import('./components/NotificationCenter').then(m => ({ default: m.NotificationCenter })));
const Favorites = lazy(() => import('./components/Favorites').then(m => ({ default: m.Favorites })));
const Payments = lazy(() => import('./components/Payments').then(m => ({ default: m.Payments })));
const PaymentMethods = lazy(() => import('./components/PaymentMethods').then(m => ({ default: m.PaymentMethods })));
const PaymentMethodsEnhanced = lazy(() => import('./components/PaymentMethodsEnhanced').then(m => ({ default: m.PaymentMethodsEnhanced })));
const PaymentGateways = lazy(() => import('./components/PaymentGateways').then(m => ({ default: m.PaymentGateways })));

// Trip Management
const RecurringTrips = lazy(() => import('./components/RecurringTrips').then(m => ({ default: m.RecurringTrips })));
const ScheduledTrips = lazy(() => import('./components/ScheduledTrips').then(m => ({ default: m.ScheduledTrips })));
const TripAnalytics = lazy(() => import('./components/TripAnalytics').then(m => ({ default: m.TripAnalytics })));
const TripsAnalyticsDashboard = lazy(() => import('./components/TripsAnalyticsDashboard').then(m => ({ default: m.TripsAnalyticsDashboard })));

// Business Features
const BusinessAccounts = lazy(() => import('./components/BusinessAccounts').then(m => ({ default: m.BusinessAccounts })));
const DriverEarnings = lazy(() => import('./components/DriverEarnings').then(m => ({ default: m.DriverEarnings })));
const ReferralProgram = lazy(() => import('./components/ReferralProgram').then(m => ({ default: m.ReferralProgram })));

// Safety & Verification
const SafetyCenter = lazy(() => import('./components/SafetyCenter').then(m => ({ default: m.SafetyCenter })));
const VerificationCenterEnhanced = lazy(() => import('./components/VerificationCenterEnhanced').then(m => ({ default: m.VerificationCenterEnhanced })));
const DisputeCenter = lazy(() => import('./components/DisputeCenter').then(m => ({ default: m.DisputeCenter })));

// Transport Services
const PackageDelivery = lazy(() => import('./components/PackageDelivery').then(m => ({ default: m.PackageDelivery })));
const CarRentals = lazy(() => import('./components/CarRentals').then(m => ({ default: m.CarRentals })));
const MotorcycleRentals = lazy(() => import('./components/MotorcycleRentals').then(m => ({ default: m.MotorcycleRentals })));
const ScooterRentals = lazy(() => import('./components/ScooterRentals').then(m => ({ default: m.ScooterRentals })));
const LuxuryRides = lazy(() => import('./components/LuxuryRides').then(m => ({ default: m.LuxuryRides })));
const OnDemandChauffeur = lazy(() => import('./components/chauffeur/OnDemandChauffeur').then(m => ({ default: m.OnDemandChauffeur })));
const ShuttleService = lazy(() => import('./components/ShuttleService').then(m => ({ default: m.ShuttleService })));
const PublicBus = lazy(() => import('./components/PublicBus').then(m => ({ default: m.PublicBus })));

// Specialized Transport
const MedicalTransport = lazy(() => import('./components/MedicalTransport').then(m => ({ default: m.MedicalTransport })));
const SchoolTransport = lazy(() => import('./components/SchoolTransport').then(m => ({ default: m.SchoolTransport })));
const PetTransport = lazy(() => import('./components/PetTransport').then(m => ({ default: m.PetTransport })));
const GiftTransport = lazy(() => import('./components/GiftTransport').then(m => ({ default: m.GiftTransport })));
const FreightShipping = lazy(() => import('./components/FreightShipping').then(m => ({ default: m.FreightShipping })));

// Admin Dashboards
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const TripInjectionDashboard = lazy(() => import('./components/admin/TripInjectionDashboard').then(m => ({ default: m.TripInjectionDashboard })));
const CityLaunchTracker = lazy(() => import('./components/admin/CityLaunchTracker').then(m => ({ default: m.CityLaunchTracker })));
const RealTimeOperationsDashboard = lazy(() => import('./components/admin/RealTimeOperationsDashboard').then(m => ({ default: m.RealTimeOperationsDashboard })));
const FinancialDashboard = lazy(() => import('./components/admin/FinancialDashboard').then(m => ({ default: m.FinancialDashboard })));
const DriverPerformanceDashboard = lazy(() => import('./components/admin/DriverPerformanceDashboard').then(m => ({ default: m.DriverPerformanceDashboard })));
const RiderBehaviorDashboard = lazy(() => import('./components/admin/RiderBehaviorDashboard').then(m => ({ default: m.RiderBehaviorDashboard })));
const SupplyDemandDashboard = lazy(() => import('./components/admin/SupplyDemandDashboard').then(m => ({ default: m.SupplyDemandDashboard })));
const CustomerSupportDashboard = lazy(() => import('./components/admin/CustomerSupportDashboard').then(m => ({ default: m.CustomerSupportDashboard })));
const MarketingDashboard = lazy(() => import('./components/admin/MarketingDashboard').then(m => ({ default: m.MarketingDashboard })));
const FraudDetectionDashboard = lazy(() => import('./components/admin/FraudDetectionDashboard').then(m => ({ default: m.FraudDetectionDashboard })));
const SafetyIncidentsDashboard = lazy(() => import('./components/admin/SafetyIncidentsDashboard').then(m => ({ default: m.SafetyIncidentsDashboard })));
const CompetitiveIntelligenceDashboard = lazy(() => import('./components/admin/CompetitiveIntelligenceDashboard').then(m => ({ default: m.CompetitiveIntelligenceDashboard })));
const ProductAnalyticsDashboard = lazy(() => import('./components/admin/ProductAnalyticsDashboard').then(m => ({ default: m.ProductAnalyticsDashboard })));
const RegulatoryComplianceDashboard = lazy(() => import('./components/admin/RegulatoryComplianceDashboard').then(m => ({ default: m.RegulatoryComplianceDashboard })));
const LegalComplianceValidator = lazy(() => import('./components/admin/LegalComplianceValidator').then(m => ({ default: m.LegalComplianceValidator })));
const QATestingDashboard = lazy(() => import('./components/admin/QATestingDashboard').then(m => ({ default: m.QATestingDashboard })));
const UATTestingDashboard = lazy(() => import('./components/admin/UATTestingDashboard').then(m => ({ default: m.UATTestingDashboard })));

// Analysis Dashboards
const MarketAnalysisDashboard = lazy(() => import('./components/MarketAnalysisDashboard').then(m => ({ default: m.MarketAnalysisDashboard })));
const GapAnalysisDashboard = lazy(() => import('./components/GapAnalysisDashboard').then(m => ({ default: m.GapAnalysisDashboard })));
const SuperAppCompletionDashboard = lazy(() => import('./components/SuperAppCompletionDashboard').then(m => ({ default: m.SuperAppCompletionDashboard })));

// Premium Features
const RideSocial = lazy(() => import('./components/social/RideSocial').then(m => ({ default: m.RideSocial })));
const SocialHub = lazy(() => import('./components/social/SocialHub').then(m => ({ default: m.SocialHub })));
const GamificationHub = lazy(() => import('./components/gamification/GamificationHub').then(m => ({ default: m.GamificationHub })));
const RidePredictionAI = lazy(() => import('./components/ai/RidePredictionAI').then(m => ({ default: m.RidePredictionAI })));
const EnhancedCarbonTracking = lazy(() => import('./components/carbon/EnhancedCarbonTracking').then(m => ({ default: m.EnhancedCarbonTracking })));
const InRideEntertainment = lazy(() => import('./components/entertainment/InRideEntertainment').then(m => ({ default: m.InRideEntertainment })));
const ARNavigationPro = lazy(() => import('./components/ar/ARNavigationPro').then(m => ({ default: m.ARNavigationPro })));
const AdvancedVoiceCommands = lazy(() => import('./components/voice/AdvancedVoiceCommands').then(m => ({ default: m.AdvancedVoiceCommands })));
const DriverCreditDashboard = lazy(() => import('./components/credit/DriverCreditDashboard').then(m => ({ default: m.DriverCreditDashboard })));

// Revenue Features
const SubscriptionPlans = lazy(() => import('./components/revenue/SubscriptionPlans').then(m => ({ default: m.SubscriptionPlans })));
const DynamicPricing = lazy(() => import('./components/revenue/DynamicPricing').then(m => ({ default: m.DynamicPricing })));
const MarketplaceAds = lazy(() => import('./components/revenue/MarketplaceAds').then(m => ({ default: m.MarketplaceAds })));
const LoyaltyRewards = lazy(() => import('./components/revenue/LoyaltyRewards').then(m => ({ default: m.LoyaltyRewards })));
const CarbonOffset = lazy(() => import('./components/revenue/CarbonOffset').then(m => ({ default: m.CarbonOffset })));

// Legal
const TermsOfService = lazy(() => import('./components/legal/TermsOfService').then(m => ({ default: m.TermsOfService })));
const PrivacyPolicy = lazy(() => import('./components/legal/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));

// Loading fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <LoadingSpinner />
  </div>
);

// Wrapper for lazy components
const LazyRoute = ({ component: Component, ...props }: { component: React.ComponentType<any>, [key: string]: any }) => (
  <Suspense fallback={<PageLoader />}>
    <Component {...props} />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <LazyRoute component={LandingPage} />,
      },
      {
        path: 'auth',
        element: <LazyRoute component={AuthPage} />,
      },
    ],
  },
  {
    path: '/app',
    element: <ProtectedRoute><RootLayout /></ProtectedRoute>,
    children: [
      {
        index: true,
        element: <Navigate to="/app/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <LazyRoute component={EnhancedDashboard} />,
      },
      
      // Ride Sharing
      {
        path: 'find-ride',
        element: <LazyRoute component={FindRide} />,
      },
      {
        path: 'carpool',
        element: <Navigate to="/app/find-ride" replace />,
      },
      {
        path: 'offer-ride',
        element: <LazyRoute component={OfferRide} />,
      },
      {
        path: 'my-trips',
        element: <LazyRoute component={MyTrips} />,
      },
      {
        path: 'recurring',
        element: <LazyRoute component={RecurringTrips} />,
      },
      {
        path: 'scheduled-trips',
        element: <LazyRoute component={ScheduledTrips} />,
      },
      
      // Communication
      {
        path: 'messages',
        element: <LazyRoute component={Messages} />,
      },
      
      // User Management
      {
        path: 'profile',
        element: <LazyRoute component={EnhancedUserProfile} />,
      },
      {
        path: 'settings',
        element: <LazyRoute component={Settings} />,
      },
      {
        path: 'notifications',
        element: <LazyRoute component={NotificationCenter} />,
      },
      {
        path: 'favorites',
        element: <LazyRoute component={Favorites} />,
      },
      
      // Payments
      {
        path: 'payments',
        element: <LazyRoute component={Payments} />,
      },
      {
        path: 'payment-methods',
        element: <LazyRoute component={PaymentMethods} />,
      },
      {
        path: 'payment-methods-enhanced',
        element: <LazyRoute component={PaymentMethodsEnhanced} />,
      },
      {
        path: 'payment-gateways',
        element: <LazyRoute component={PaymentGateways} />,
      },
      
      // Analytics
      {
        path: 'analytics',
        element: <LazyRoute component={TripAnalytics} />,
      },
      {
        path: 'trips-analytics-dashboard',
        element: <LazyRoute component={TripsAnalyticsDashboard} />,
      },
      {
        path: 'market-analysis',
        element: <LazyRoute component={MarketAnalysisDashboard} />,
      },
      {
        path: 'gap-analysis',
        element: <LazyRoute component={GapAnalysisDashboard} />,
      },
      {
        path: 'super-app-completion',
        element: <LazyRoute component={SuperAppCompletionDashboard} />,
      },
      
      // Business
      {
        path: 'business',
        element: <LazyRoute component={BusinessAccounts} />,
      },
      {
        path: 'driver-earnings',
        element: <LazyRoute component={DriverEarnings} />,
      },
      {
        path: 'referrals',
        element: <LazyRoute component={ReferralProgram} />,
      },
      
      // Safety & Verification
      {
        path: 'safety',
        element: <LazyRoute component={SafetyCenter} />,
      },
      {
        path: 'verification',
        element: <LazyRoute component={VerificationCenterEnhanced} />,
      },
      {
        path: 'dispute-center',
        element: <LazyRoute component={DisputeCenter} />,
      },
      
      // Transport Services
      {
        path: 'services',
        children: [
          {
            path: 'delivery',
            element: <LazyRoute component={PackageDelivery} />,
          },
          {
            path: 'package-delivery',
            element: <Navigate to="/app/services/delivery" replace />,
          },
          {
            path: 'car-rentals',
            element: <LazyRoute component={CarRentals} />,
          },
          {
            path: 'motorcycles',
            element: <LazyRoute component={MotorcycleRentals} />,
          },
          {
            path: 'scooters',
            element: <LazyRoute component={ScooterRentals} />,
          },
          {
            path: 'luxury',
            element: <LazyRoute component={LuxuryRides} />,
          },
          {
            path: 'chauffeur',
            element: <LazyRoute component={OnDemandChauffeur} />,
          },
          {
            path: 'on-demand-chauffeur',
            element: <Navigate to="/app/services/chauffeur" replace />,
          },
          {
            path: 'shuttle',
            element: <LazyRoute component={ShuttleService} />,
          },
          {
            path: 'public-bus',
            element: <LazyRoute component={PublicBus} />,
          },
          {
            path: 'medical',
            element: <LazyRoute component={MedicalTransport} />,
          },
          {
            path: 'school',
            element: <LazyRoute component={SchoolTransport} />,
          },
          {
            path: 'pets',
            element: <LazyRoute component={PetTransport} />,
          },
          {
            path: 'gifts',
            element: <LazyRoute component={GiftTransport} />,
          },
          {
            path: 'gift-transport',
            element: <Navigate to="/app/services/gifts" replace />,
          },
          {
            path: 'freight',
            element: <LazyRoute component={FreightShipping} />,
          },
        ],
      },
      
      // Admin Routes
      {
        path: 'admin',
        children: [
          {
            index: true,
            element: <LazyRoute component={AdminDashboard} />,
          },
          {
            path: 'trip-injection',
            element: <LazyRoute component={TripInjectionDashboard} />,
          },
          {
            path: 'city-launch-tracker',
            element: <LazyRoute component={CityLaunchTracker} />,
          },
          {
            path: 'real-time-operations',
            element: <LazyRoute component={RealTimeOperationsDashboard} />,
          },
          {
            path: 'financial-overview',
            element: <LazyRoute component={FinancialDashboard} />,
          },
          {
            path: 'driver-performance',
            element: <LazyRoute component={DriverPerformanceDashboard} />,
          },
          {
            path: 'rider-behavior',
            element: <LazyRoute component={RiderBehaviorDashboard} />,
          },
          {
            path: 'supply-demand',
            element: <LazyRoute component={SupplyDemandDashboard} />,
          },
          {
            path: 'customer-support',
            element: <LazyRoute component={CustomerSupportDashboard} />,
          },
          {
            path: 'marketing-performance',
            element: <LazyRoute component={MarketingDashboard} />,
          },
          {
            path: 'fraud-detection',
            element: <LazyRoute component={FraudDetectionDashboard} />,
          },
          {
            path: 'safety-incidents',
            element: <LazyRoute component={SafetyIncidentsDashboard} />,
          },
          {
            path: 'competitive-intelligence',
            element: <LazyRoute component={CompetitiveIntelligenceDashboard} />,
          },
          {
            path: 'product-analytics',
            element: <LazyRoute component={ProductAnalyticsDashboard} />,
          },
          {
            path: 'regulatory-compliance',
            element: <LazyRoute component={RegulatoryComplianceDashboard} />,
          },
          {
            path: 'legal-compliance',
            element: <LazyRoute component={LegalComplianceValidator} />,
          },
          {
            path: 'qa-testing',
            element: <LazyRoute component={QATestingDashboard} />,
          },
          {
            path: 'uat-testing',
            element: <LazyRoute component={UATTestingDashboard} />,
          },
        ],
      },
      
      // Premium Features
      {
        path: 'premium',
        children: [
          {
            path: 'social',
            element: <LazyRoute component={RideSocial} />,
          },
          {
            path: 'social-hub',
            element: <LazyRoute component={SocialHub} />,
          },
          {
            path: 'gamification',
            element: <LazyRoute component={GamificationHub} />,
          },
          {
            path: 'ai-prediction',
            element: <LazyRoute component={RidePredictionAI} />,
          },
          {
            path: 'carbon-tracking',
            element: <LazyRoute component={EnhancedCarbonTracking} />,
          },
          {
            path: 'entertainment',
            element: <LazyRoute component={InRideEntertainment} />,
          },
          {
            path: 'ar-navigation',
            element: <LazyRoute component={ARNavigationPro} />,
          },
          {
            path: 'voice-commands',
            element: <LazyRoute component={AdvancedVoiceCommands} />,
          },
          {
            path: 'driver-credit',
            element: <LazyRoute component={DriverCreditDashboard} />,
          },
        ],
      },
      
      // Revenue Features
      {
        path: 'revenue',
        children: [
          {
            path: 'subscriptions',
            element: <LazyRoute component={SubscriptionPlans} />,
          },
          {
            path: 'dynamic-pricing',
            element: <LazyRoute component={DynamicPricing} />,
          },
          {
            path: 'marketplace-ads',
            element: <LazyRoute component={MarketplaceAds} />,
          },
          {
            path: 'loyalty-rewards',
            element: <LazyRoute component={LoyaltyRewards} />,
          },
          {
            path: 'carbon-offset',
            element: <LazyRoute component={CarbonOffset} />,
          },
        ],
      },
      
      // Legal
      {
        path: 'legal',
        children: [
          {
            path: 'terms',
            element: <LazyRoute component={TermsOfService} />,
          },
          {
            path: 'privacy',
            element: <LazyRoute component={PrivacyPolicy} />,
          },
        ],
      },
      
      // Backward compatibility aliases (legacy routes)
      {
        path: 'ride-social',
        element: <Navigate to="/app/premium/social" replace />,
      },
      {
        path: 'gamification-hub',
        element: <Navigate to="/app/premium/gamification" replace />,
      },
      {
        path: 'ride-prediction-ai',
        element: <Navigate to="/app/premium/ai-prediction" replace />,
      },
      {
        path: 'enhanced-carbon-tracking',
        element: <Navigate to="/app/premium/carbon-tracking" replace />,
      },
      {
        path: 'in-ride-entertainment',
        element: <Navigate to="/app/premium/entertainment" replace />,
      },
      {
        path: 'ar-navigation-pro',
        element: <Navigate to="/app/premium/ar-navigation" replace />,
      },
      {
        path: 'advanced-voice-commands',
        element: <Navigate to="/app/premium/voice-commands" replace />,
      },
      {
        path: 'driver-credit-dashboard',
        element: <Navigate to="/app/premium/driver-credit" replace />,
      },
      {
        path: 'admin-dashboard',
        element: <Navigate to="/app/admin" replace />,
      },
      {
        path: 'terms-of-service',
        element: <Navigate to="/app/legal/terms" replace />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);