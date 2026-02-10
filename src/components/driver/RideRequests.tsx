/**
 * Ride Requests Component for Drivers
 * Shows incoming ride requests with accept/reject functionality
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Navigation, 
  Clock, 
  DollarSign, 
  MapPin, 
  User, 
  Star,
  X,
  Check,
  Phone,
  MessageCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTranslation } from '../hooks/useTranslation';
import type { RideRequest } from '../../types/driver';

interface RideRequestsProps {
  onNavigate: (page: string) => void;
}

export function RideRequests({ onNavigate }: RideRequestsProps) {
  const { t } = useTranslation();
  const [requests, setRequests] = useState<RideRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<RideRequest | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<Record<string, number>>({});

  // Fetch ride requests
  useEffect(() => {
    // TODO: Replace with real-time WebSocket connection
    const mockRequests: RideRequest[] = [
      {
        id: 'req-1',
        passenger_id: 'pass-1',
        passenger_name: 'Sara Ahmad',
        passenger_rating: 4.9,
        passenger_avatar: undefined,
        pickup_location: {
          address: 'Abdoun Circle, Amman',
          lat: 31.9539,
          lng: 35.8623,
        },
        dropoff_location: {
          address: 'Rainbow Street, Jabal Amman',
          lat: 31.9522,
          lng: 35.9290,
        },
        estimated_fare: 8.50,
        estimated_distance: 5.2,
        estimated_duration: 15,
        surge_multiplier: 1.0,
        seats_requested: 1,
        service_type: 'standard',
        pickup_time: new Date(Date.now() + 10 * 60000).toISOString(),
        request_expires_at: new Date(Date.now() + 30000).toISOString(),
        created_at: new Date().toISOString(),
      },
    ];

    setRequests(mockRequests);
  }, []);

  // Update countdown timers
  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeRemaining: Record<string, number> = {};
      requests.forEach((req) => {
        const expiresAt = new Date(req.request_expires_at).getTime();
        const now = Date.now();
        const remaining = Math.max(0, Math.floor((expiresAt - now) / 1000));
        newTimeRemaining[req.id] = remaining;
      });
      setTimeRemaining(newTimeRemaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [requests]);

  const handleAcceptRequest = useCallback(async (requestId: string) => {
    // TODO: API call to accept ride
    console.log('Accepting ride request:', requestId);
    
    // Remove from requests list
    setRequests((prev) => prev.filter((req) => req.id !== requestId));
    setSelectedRequest(null);
    
    // Navigate to active trip
    onNavigate('driver-active-trip');
  }, [onNavigate]);

  const handleRejectRequest = useCallback(async (requestId: string) => {
    // TODO: API call to reject ride
    console.log('Rejecting ride request:', requestId);
    
    // Remove from requests list
    setRequests((prev) => prev.filter((req) => req.id !== requestId));
    setSelectedRequest(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('driver.requests.title')}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {requests.length} {t('driver.requests.pending')}
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {requests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-12"
            >
              <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Navigation className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {t('driver.requests.no_requests')}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {t('driver.requests.waiting_for_rides')}
              </p>
              <Button onClick={() => onNavigate('driver-dashboard')}>
                {t('driver.requests.back_to_dashboard')}
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <motion.div
                  key={request.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="relative"
                >
                  <Card className="overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-colors">
                    {/* Urgency Banner */}
                    {timeRemaining[request.id] <= 10 && (
                      <div className="bg-red-500 text-white text-center py-1 text-xs font-medium">
                        ⚠️ {t('driver.requests.expires_soon')} - {timeRemaining[request.id]}s
                      </div>
                    )}

                    <CardContent className="p-6">
                      {/* Passenger Info */}
                      <div className="flex items-center gap-4 mb-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={request.passenger_avatar} />
                          <AvatarFallback className="bg-primary/10 text-primary text-lg">
                            {request.passenger_name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {request.passenger_name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <span className="text-sm font-medium">{request.passenger_rating.toFixed(1)}</span>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {request.seats_requested} {request.seats_requested === 1 ? t('common.seat') : t('common.seats')}
                            </Badge>
                            {request.surge_multiplier > 1.0 && (
                              <Badge variant="destructive" className="text-xs">
                                {request.surge_multiplier}x {t('driver.requests.surge')}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {request.estimated_fare.toFixed(2)} {t('currency.jod')}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {timeRemaining[request.id] || 0}s {t('driver.requests.remaining')}
                          </div>
                        </div>
                      </div>

                      {/* Route Info */}
                      <div className="space-y-3 mb-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                            <div className="w-3 h-3 bg-green-600 rounded-full" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {t('driver.requests.pickup')}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {request.pickup_location.address}
                            </p>
                          </div>
                        </div>

                        <div className="ml-4 border-l-2 border-dashed border-gray-300 dark:border-gray-600 h-8" />

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                            <MapPin className="h-4 w-4 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {t('driver.requests.dropoff')}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {request.dropoff_location.address}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Trip Stats */}
                      <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-600 dark:text-gray-400 mb-1">
                            <Navigation className="h-4 w-4" />
                          </div>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {request.estimated_distance.toFixed(1)} {t('common.km')}
                          </p>
                          <p className="text-xs text-gray-500">{t('driver.requests.distance')}</p>
                        </div>
                        <div className="text-center border-x border-gray-200 dark:border-gray-700">
                          <div className="flex items-center justify-center gap-1 text-gray-600 dark:text-gray-400 mb-1">
                            <Clock className="h-4 w-4" />
                          </div>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {request.estimated_duration} {t('common.min')}
                          </p>
                          <p className="text-xs text-gray-500">{t('driver.requests.duration')}</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-600 dark:text-gray-400 mb-1">
                            <DollarSign className="h-4 w-4" />
                          </div>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">
                            {(request.estimated_fare / request.estimated_distance).toFixed(2)}
                          </p>
                          <p className="text-xs text-gray-500">{t('driver.requests.per_km')}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant="destructive"
                          className="w-full"
                          onClick={() => handleRejectRequest(request.id)}
                        >
                          <X className="h-5 w-5 mr-2" />
                          {t('driver.requests.reject')}
                        </Button>
                        <Button
                          variant="default"
                          className="w-full bg-green-600 hover:bg-green-700"
                          onClick={() => handleAcceptRequest(request.id)}
                        >
                          <Check className="h-5 w-5 mr-2" />
                          {t('driver.requests.accept')}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
