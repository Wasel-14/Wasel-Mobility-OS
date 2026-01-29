/**
 * Admin Dashboard - Complete Platform Management
 * 
 * Comprehensive admin interface for managing users, trips,
 * disputes, financials, and system health.
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Users, 
  Car, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp,
  Activity,
  Download,
  LayoutDashboard,
  Radio,
  ShieldAlert,
  Megaphone,
  Scale,
  Crosshair,
  Box,
  Headphones
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../services/api';

// Existing Components (Keeping them for backward compatibility if needed)
import { UserManagement } from './UserManagement';
// import { TripMonitoring } from './TripMonitoring'; // Replaced by RealTimeOperations
// import { FinancialReports } from './FinancialReports'; // Replaced by FinancialDashboard
// import { FraudDetection } from './FraudDetection'; // Replaced by FraudDetectionDashboard
import { DisputeManagement } from './DisputeManagement';
import { SystemHealth } from './SystemHealth';

// New Comprehensive Dashboards (Solving GAPS D01-D12)
import { RealTimeOperationsDashboard } from './RealTimeOperationsDashboard'; // GAP-D01
import { FinancialDashboard } from './FinancialDashboard'; // GAP-D02
import { DriverPerformanceDashboard } from './DriverPerformanceDashboard'; // GAP-D03
import { RiderBehaviorDashboard } from './RiderBehaviorDashboard'; // GAP-D04
import { SupplyDemandDashboard } from './SupplyDemandDashboard'; // GAP-D05
import { CustomerSupportDashboard } from './CustomerSupportDashboard'; // GAP-D06
import { MarketingDashboard } from './MarketingDashboard'; // GAP-D07
import { FraudDetectionDashboard } from './FraudDetectionDashboard'; // GAP-D08
import { SafetyIncidentsDashboard } from './SafetyIncidentsDashboard'; // GAP-D09
import { CompetitiveIntelligenceDashboard } from './CompetitiveIntelligenceDashboard'; // GAP-D10
import { ProductAnalyticsDashboard } from './ProductAnalyticsDashboard'; // GAP-D11
import { RegulatoryComplianceDashboard } from './RegulatoryComplianceDashboard'; // GAP-D12

interface DashboardStats {
  users: {
    total: number;
    active: number;
    drivers: number;
    passengers: number;
    newToday: number;
  };
  trips: {
    active: number;
    completed: number;
    cancelled: number;
  };
  financials: {
    todayRevenue: number;
    monthRevenue: number;
  };
  disputes: {
    open: number;
    underReview: number;
  };
  system: {
    uptime: number;
    apiResponseTime: number;
    errorRate: number;
    activeConnections: number;
  };
}

export function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadDashboardStats();
    const interval = setInterval(loadDashboardStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardStats = async () => {
    setLoading(true);
    try {
      // Mock data for the Overview tab specifically
      const mockStats: DashboardStats = {
        users: {
          total: 12450,
          active: 8900,
          drivers: 3400,
          passengers: 9050,
          newToday: 45,
        },
        trips: {
          active: 247,
          completed: 3847,
          cancelled: 52,
        },
        financials: {
          todayRevenue: 52340.50,
          monthRevenue: 1245890.25,
        },
        disputes: {
          open: 12,
          underReview: 8,
        },
        system: {
          uptime: 99.98,
          apiResponseTime: 124,
          errorRate: 0.01,
          activeConnections: 1840,
        },
      };

      setStats(mockStats);
    } catch (error) {
      console.error('Failed to load dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <LayoutDashboard className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Wassel Super Admin</h1>
                <p className="text-sm text-muted-foreground">
                  Central Command & Control
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-bold animate-pulse">
                <Radio className="w-3 h-3" />
                SYSTEM LIVE
              </div>
              <Button variant="outline" onClick={loadDashboardStats} size="sm">
                <Activity className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm">
                <Download className="w-4 h-4 mr-2" />
                Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="relative">
            <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-white dark:bg-gray-800 border rounded-xl shadow-sm no-scrollbar">
              <TabsTrigger value="overview" className="flex-shrink-0">Overview</TabsTrigger>
              <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1 flex-shrink-0" />
              <TabsTrigger value="ops" className="flex-shrink-0 text-red-600 data-[state=active]:bg-red-50 dark:data-[state=active]:bg-red-900/20">Live Ops</TabsTrigger>
              <TabsTrigger value="financials" className="flex-shrink-0">Financials</TabsTrigger>
              <TabsTrigger value="drivers" className="flex-shrink-0">Drivers</TabsTrigger>
              <TabsTrigger value="riders" className="flex-shrink-0">Riders</TabsTrigger>
              <TabsTrigger value="supply" className="flex-shrink-0">Supply/Demand</TabsTrigger>
              <TabsTrigger value="support" className="flex-shrink-0">Support</TabsTrigger>
              <TabsTrigger value="marketing" className="flex-shrink-0">Marketing</TabsTrigger>
              <TabsTrigger value="fraud" className="flex-shrink-0 text-orange-600 data-[state=active]:bg-orange-50 dark:data-[state=active]:bg-orange-900/20">Fraud</TabsTrigger>
              <TabsTrigger value="safety" className="flex-shrink-0 text-red-600 data-[state=active]:bg-red-50 dark:data-[state=active]:bg-red-900/20">Safety</TabsTrigger>
              <TabsTrigger value="compliance" className="flex-shrink-0">Compliance</TabsTrigger>
              <TabsTrigger value="competition" className="flex-shrink-0">Competition</TabsTrigger>
              <TabsTrigger value="product" className="flex-shrink-0">Product</TabsTrigger>
              <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1 flex-shrink-0" />
              <TabsTrigger value="users" className="flex-shrink-0">User Mgmt</TabsTrigger>
              <TabsTrigger value="system" className="flex-shrink-0">System Health</TabsTrigger>
            </TabsList>
          </div>

          {/* 1. Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.users.total.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+{stats.users.newToday}</span> new today
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Active Trips</CardTitle>
                  <Car className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.trips.active}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">Live</Badge>
                    <span className="text-xs text-muted-foreground">{stats.trips.completed} completed</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Revenue Today</CardTitle>
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">AED {stats.financials.todayRevenue.toLocaleString()}</div>
                   <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+12.5%</span> vs yesterday
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">System Status</CardTitle>
                  <Activity className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.system.uptime}%</div>
                  <p className="text-xs text-muted-foreground">
                    All systems operational
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RealTimeOperationsDashboard />
            </div>
          </TabsContent>

          {/* 2. Real-Time Operations (GAP-D01) */}
          <TabsContent value="ops" className="min-h-[600px]">
            <RealTimeOperationsDashboard />
          </TabsContent>

          {/* 3. Financials (GAP-D02) */}
          <TabsContent value="financials">
            <FinancialDashboard />
          </TabsContent>

          {/* 4. Drivers (GAP-D03) */}
          <TabsContent value="drivers">
            <DriverPerformanceDashboard />
          </TabsContent>

          {/* 5. Riders (GAP-D04) */}
          <TabsContent value="riders">
            <RiderBehaviorDashboard />
          </TabsContent>

          {/* 6. Supply & Demand (GAP-D05) */}
          <TabsContent value="supply">
            <SupplyDemandDashboard />
          </TabsContent>

          {/* 7. Support (GAP-D06) */}
          <TabsContent value="support">
            <CustomerSupportDashboard />
          </TabsContent>

          {/* 8. Marketing (GAP-D07) */}
          <TabsContent value="marketing">
            <MarketingDashboard />
          </TabsContent>

          {/* 9. Fraud (GAP-D08) */}
          <TabsContent value="fraud">
            <FraudDetectionDashboard />
          </TabsContent>

          {/* 10. Safety (GAP-D09) */}
          <TabsContent value="safety">
            <SafetyIncidentsDashboard />
          </TabsContent>

          {/* 11. Competition (GAP-D10) */}
          <TabsContent value="competition">
            <CompetitiveIntelligenceDashboard />
          </TabsContent>

          {/* 12. Product (GAP-D11) */}
          <TabsContent value="product">
            <ProductAnalyticsDashboard />
          </TabsContent>

          {/* 13. Compliance (GAP-D12) */}
          <TabsContent value="compliance">
            <RegulatoryComplianceDashboard />
          </TabsContent>

          {/* Legacy: User Management */}
          <TabsContent value="users">
            <UserManagement />
          </TabsContent>

          {/* Legacy: System Health */}
          <TabsContent value="system">
            <SystemHealth />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
