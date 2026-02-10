/**
 * Heat Map Component for Drivers
 * Shows high-demand areas with surge pricing visualization
 */

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, MapPin, DollarSign, Users, Clock, Navigation } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { GoogleMapComponent } from '../GoogleMapComponent';
import { useTranslation } from '../hooks/useTranslation';
import type { HeatMapZone } from '../../types/driver';

interface HeatMapProps {
  onNavigate: (page: string) => void;
}

export function DriverHeatMap({ onNavigate }: HeatMapProps) {
  const { t } = useTranslation();
  const [zones, setZones] = useState<HeatMapZone[]>([]);
  const [selectedZone, setSelectedZone] = useState<HeatMapZone | null>(null);
  const [mapCenter, setMapCenter] = useState({ lat: 31.9539, lng: 35.8623 }); // Amman

  // Fetch demand zones
  useEffect(() => {
    // TODO: Replace with real-time API
    const mockZones: HeatMapZone[] = [
      {
        id: 'zone-1',
        center: { lat: 31.9539, lng: 35.8623 },
        radius: 1000,
        demand_level: 'very_high',
        surge_multiplier: 2.5,
        estimated_wait_time: 2,
        active_riders: 15,
        active_drivers: 3,
      },
      {
        id: 'zone-2',
        center: { lat: 31.9522, lng: 35.9290 },
        radius: 800,
        demand_level: 'high',
        surge_multiplier: 1.8,
        estimated_wait_time: 5,
        active_riders: 8,
        active_drivers: 4,
      },
      {
        id: 'zone-3',
        center: { lat: 31.9645, lng: 35.8567 },
        radius: 1200,
        demand_level: 'medium',
        surge_multiplier: 1.2,
        estimated_wait_time: 8,
        active_riders: 4,
        active_drivers: 6,
      },
      {
        id: 'zone-4',
        center: { lat: 31.9412, lng: 35.8734 },
        radius: 600,
        demand_level: 'low',
        surge_multiplier: 1.0,
        estimated_wait_time: 15,
        active_riders: 2,
        active_drivers: 8,
      },
    ];

    setZones(mockZones);
  }, []);

  const getDemandColor = (level: HeatMapZone['demand_level']) => {
    switch (level) {
      case 'very_high':
        return '#dc2626'; // red-600
      case 'high':
        return '#ea580c'; // orange-600
      case 'medium':
        return '#f59e0b'; // amber-500
      case 'low':
        return '#10b981'; // green-500
      default:
        return '#6b7280'; // gray-500
    }
  };

  const handleZoneClick = useCallback((zone: HeatMapZone) => {
    setSelectedZone(zone);
    setMapCenter(zone.center);
  }, []);

  const handleNavigateToZone = useCallback((zone: HeatMapZone) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${zone.center.lat},${zone.center.lng}&travelmode=driving`;
    window.open(url, '_blank');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('driver.heatmap.title')}
            </h1>
            <Button variant="outline" onClick={() => onNavigate('driver-dashboard')}>
              {t('common.back')}
            </Button>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="relative h-[60vh]">
        <GoogleMapComponent
          center={mapCenter}
          zoom={12}
          markers={zones.map((zone) => ({
            position: zone.center,
            label: `${zone.surge_multiplier}x`,
            icon: getDemandColor(zone.demand_level),
          }))}
          circles={zones.map((zone) => ({
            center: zone.center,
            radius: zone.radius,
            fillColor: getDemandColor(zone.demand_level),
            fillOpacity: 0.2,
            strokeColor: getDemandColor(zone.demand_level),
            strokeOpacity: 0.8,
            strokeWeight: 2,
          }))}
        />

        {/* Legend */}
        <Card className="absolute top-4 right-4 w-48">
          <CardContent className="p-3">
            <h3 className="text-sm font-bold mb-2">{t('driver.heatmap.demand')}</h3>
            <div className="space-y-2">
              {(['very_high', 'high', 'medium', 'low'] as const).map((level) => (
                <div key={level} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getDemandColor(level) }}
                  />
                  <span className="text-xs">{t(`driver.heatmap.${level}`)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Details */}
      <div className="p-4 space-y-4">
        {selectedZone && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <Card className="border-2" style={{ borderColor: getDemandColor(selectedZone.demand_level) }}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{t('driver.heatmap.selected_zone')}</span>
                  <Badge
                    style={{
                      backgroundColor: getDemandColor(selectedZone.demand_level),
                      color: 'white',
                    }}
                  >
                    {t(`driver.heatmap.${selectedZone.demand_level}`)}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {t('driver.heatmap.surge')}
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {selectedZone.surge_multiplier}x
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {t('driver.heatmap.wait_time')}
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {selectedZone.estimated_wait_time}m
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Users className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {t('driver.heatmap.riders')}
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {selectedZone.active_riders}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <Navigation className="h-5 w-5 text-orange-600" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {t('driver.heatmap.drivers')}
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {selectedZone.active_drivers}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => handleNavigateToZone(selectedZone)}
                >
                  <MapPin className="h-5 w-5 mr-2" />
                  {t('driver.heatmap.navigate_here')}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* All Zones List */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
            {t('driver.heatmap.all_zones')}
          </h2>
          <div className="space-y-3">
            {zones
              .sort((a, b) => b.surge_multiplier - a.surge_multiplier)
              .map((zone) => (
                <motion.div
                  key={zone.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleZoneClick(zone)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge
                          style={{
                            backgroundColor: getDemandColor(zone.demand_level),
                            color: 'white',
                          }}
                        >
                          {t(`driver.heatmap.${zone.demand_level}`)}
                        </Badge>
                        <span className="text-xl font-bold text-green-600">
                          {zone.surge_multiplier}x
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {t('driver.heatmap.wait')}
                          </p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {zone.estimated_wait_time}m
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {t('driver.heatmap.riders')}
                          </p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {zone.active_riders}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {t('driver.heatmap.drivers')}
                          </p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {zone.active_drivers}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
