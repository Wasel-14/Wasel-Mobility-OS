/**
 * Driver Dashboard Component
 * Main interface for drivers to manage rides, earnings, and availability
 */

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { 
  Power, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  MapPin, 
  Star,
  Navigation,
  Battery,
  Wifi,
  Settings,
  Bell,
  Menu
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { useTranslation } from '../hooks/useTranslation';
import type { DriverProfile, DriverEarnings } from '../../types/driver';

interface DriverDashboardProps {
  onNavigate: (page: string) => void;
}

export function DriverDashboard({ onNavigate }: DriverDashboardProps) {
  const { t } = useTranslation();
  const [isOnline, setIsOnline] = useState(false);
  const [driverProfile, setDriverProfile] = useState<DriverProfile | null>(null);
  const [earnings, setEarnings] = useState<DriverEarnings | null>(null);

  // Fetch driver profile and earnings
  useEffect(() => {
    // TODO: Replace with actual API call
    const mockProfile: DriverProfile = {
      id: 'driver-1',
      user_id: 'user-1',
      full_name: 'Ahmed Hassan',
      email: 'ahmed@wassel.app',
      phone: '+962791234567',
      license_number: 'JOR123456',
      license_expiry: '2026-12-31',
      license_verified: true,
      vehicle_id: 'vehicle-1',
      status: 'offline',
      availability_status: 'unavailable',
      rating: 4.8,
      total_trips: 1247,
      total_earnings: 15678.50,
      acceptance_rate: 92,
      cancellation_rate: 3,
      hours_worked_today: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const mockEarnings: DriverEarnings = {
      today: {
        trips: 0,
        gross_earnings: 0,
        net_earnings: 0,
        tips: 0,
        hours_online: 0,
      },
      week: {
        trips: 34,
        gross_earnings: 1245.75,
        net_earnings: 1058.89,
        tips: 67.50,
        hours_online: 42.5,
      },
      month: {
        trips: 156,
        gross_earnings: 5678.90,
        net_earnings: 4827.07,
        tips: 289.30,
        hours_online: 187.25,
      },
      pending_payout: 1058.89,
      next_payout_date: '2026-02-14',
    };

    setDriverProfile(mockProfile);
    setEarnings(mockEarnings);
  }, []);

  const handleToggleOnline = useCallback(async (checked: boolean) => {
    setIsOnline(checked);
    
    // TODO: Update driver status in backend
    if (checked) {
      // Start shift
      console.log('Driver going online');
    } else {
      // End shift
      console.log('Driver going offline');
    }
  }, []);

  if (!driverProfile || !earnings) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => onNavigate('driver-menu')}>
                <Menu className="h-6 w-6" />
              </Button>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('driver.dashboard')}
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Online/Offline Toggle */}
              <div className="flex items-center gap-2">
                <span className={`text-sm font-medium ${isOnline ? 'text-green-600' : 'text-gray-500'}`}>
                  {isOnline ? t('driver.online') : t('driver.offline')}
                </span>
                <Switch checked={isOnline} onCheckedChange={handleToggleOnline} />
              </div>
              
              <Button variant="ghost" size="icon" onClick={() => onNavigate('driver-notifications')}>
                <Bell className="h-5 w-5" />
              </Button>
              
              <Button variant="ghost" size="icon" onClick={() => onNavigate('driver-settings')}>
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Status Banner */}
        {isOnline ? (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  {t('driver.status.online')}
                </p>
                <p className="text-xs text-green-700 dark:text-green-300">
                  {t('driver.status.ready_for_rides')}
                </p>
              </div>
              <Button onClick={() => onNavigate('driver-ride-requests')}>
                {t('driver.view_requests')}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <Power className="h-5 w-5 text-gray-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {t('driver.status.offline')}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {t('driver.status.go_online')}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.stats.today_earnings')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {earnings.today.net_earnings.toFixed(2)} {t('currency.jod')}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {earnings.today.trips} {t('driver.stats.trips')}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.stats.rating')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {driverProfile.rating.toFixed(1)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {driverProfile.total_trips} {t('driver.stats.total_trips')}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.stats.acceptance_rate')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {driverProfile.acceptance_rate}%
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {t('driver.stats.last_30_days')}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.stats.hours_today')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {earnings.today.hours_online.toFixed(1)}h
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {t('driver.stats.this_week')}: {earnings.week.hours_online.toFixed(1)}h
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Earnings Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                {t('driver.earnings.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.earnings.week')}
                  </span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {earnings.week.net_earnings.toFixed(2)} {t('currency.jod')}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.earnings.month')}
                  </span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {earnings.month.net_earnings.toFixed(2)} {t('currency.jod')}
                  </span>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {t('driver.earnings.pending_payout')}
                    </span>
                    <span className="text-xl font-bold text-green-600 dark:text-green-400">
                      {earnings.pending_payout.toFixed(2)} {t('currency.jod')}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {t('driver.earnings.next_payout')}: {new Date(earnings.next_payout_date).toLocaleDateString()}
                  </p>
                </div>

                <Button 
                  className="w-full" 
                  onClick={() => onNavigate('driver-earnings')}
                >
                  {t('driver.earnings.view_details')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>{t('driver.quick_actions')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-24 flex flex-col gap-2"
                  onClick={() => onNavigate('driver-heat-map')}
                >
                  <MapPin className="h-6 w-6" />
                  <span className="text-sm">{t('driver.actions.heat_map')}</span>
                </Button>

                <Button
                  variant="outline"
                  className="h-24 flex flex-col gap-2"
                  onClick={() => onNavigate('driver-navigation')}
                >
                  <Navigation className="h-6 w-6" />
                  <span className="text-sm">{t('driver.actions.navigation')}</span>
                </Button>

                <Button
                  variant="outline"
                  className="h-24 flex flex-col gap-2"
                  onClick={() => onNavigate('driver-history')}
                >
                  <Clock className="h-6 w-6" />
                  <span className="text-sm">{t('driver.actions.history')}</span>
                </Button>

                <Button
                  variant="outline"
                  className="h-24 flex flex-col gap-2"
                  onClick={() => onNavigate('driver-support')}
                >
                  <Wifi className="h-6 w-6" />
                  <span className="text-sm">{t('driver.actions.support')}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Stats */}
        <Card>
          <CardHeader>
            <CardTitle>{t('driver.performance.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.performance.acceptance_rate')}
                  </span>
                  <Badge variant={driverProfile.acceptance_rate >= 80 ? 'default' : 'destructive'}>
                    {driverProfile.acceptance_rate}%
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{ width: `${driverProfile.acceptance_rate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.performance.cancellation_rate')}
                  </span>
                  <Badge variant={driverProfile.cancellation_rate <= 5 ? 'default' : 'destructive'}>
                    {driverProfile.cancellation_rate}%
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full transition-all"
                    style={{ width: `${driverProfile.cancellation_rate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('driver.performance.rating')}
                  </span>
                  <Badge variant="default">
                    {driverProfile.rating.toFixed(1)} ★
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-yellow-600 h-2 rounded-full transition-all"
                    style={{ width: `${(driverProfile.rating / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
