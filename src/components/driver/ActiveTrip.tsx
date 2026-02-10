/**
 * Active Trip Component for Drivers
 * Real-time trip management with navigation and passenger communication
 */

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { 
  Navigation, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  User,
  CheckCircle,
  AlertCircle,
  Navigation2
} from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { GoogleMapComponent } from '../GoogleMapComponent';
import { useTranslation } from '../hooks/useTranslation';
import type { ActiveTrip } from '../../types/driver';

interface ActiveTripProps {
  tripId: string;
  onNavigate: (page: string) => void;
}

export function DriverActiveTrip({ tripId, onNavigate }: ActiveTripProps) {
  const { t } = useTranslation();
  const [trip, setTrip] = useState<ActiveTrip | null>(null);
  const [currentStep, setCurrentStep] = useState<'arriving' | 'arrived' | 'picked_up' | 'in_progress'>('arriving');

  // Fetch trip details
  useEffect(() => {
    // TODO: Replace with real API call
    const mockTrip: ActiveTrip = {
      id: tripId,
      booking_id: 'booking-1',
      passenger_id: 'pass-1',
      passenger_name: 'Sara Ahmad',
      passenger_phone: '+962791234567',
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
      status: 'arriving',
      distance_remaining: 5200,
      time_remaining: 780, // 13 minutes
      fare: 8.50,
      payment_method: 'cash',
      payment_status: 'pending',
      accepted_at: new Date().toISOString(),
    };

    setTrip(mockTrip);
    setCurrentStep(mockTrip.status as any);
  }, [tripId]);

  const handleUpdateStatus = useCallback(async (status: ActiveTrip['status']) => {
    if (!trip) return;

    // TODO: API call to update trip status
    console.log('Updating trip status:', status);
    
    setCurrentStep(status as any);
    setTrip({ ...trip, status });
  }, [trip]);

  const handleOpenNavigation = useCallback(() => {
    if (!trip) return;

    const destination = currentStep === 'arriving' || currentStep === 'arrived' 
      ? trip.pickup_location 
      : trip.dropoff_location;

    // Open in Google Maps
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination.lat},${destination.lng}&travelmode=driving`;
    window.open(url, '_blank');
  }, [trip, currentStep]);

  const handleCallPassenger = useCallback(() => {
    if (!trip) return;
    window.location.href = `tel:${trip.passenger_phone}`;
  }, [trip]);

  const handleMessagePassenger = useCallback(() => {
    onNavigate(`messages?trip_id=${tripId}`);
  }, [tripId, onNavigate]);

  if (!trip) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Map View */}
      <div className="relative h-[50vh]">
        <GoogleMapComponent
          center={trip.pickup_location}
          zoom={14}
          markers={[
            {
              position: trip.pickup_location,
              label: 'Pickup',
              icon: 'green',
            },
            {
              position: trip.dropoff_location,
              label: 'Dropoff',
              icon: 'red',
            },
          ]}
          showRoute={true}
          origin={trip.pickup_location}
          destination={trip.dropoff_location}
        />

        {/* Floating Navigation Button */}
        <Button
          size="lg"
          className="absolute bottom-4 right-4 shadow-lg"
          onClick={handleOpenNavigation}
        >
          <Navigation2 className="h-5 w-5 mr-2" />
          {t('driver.navigate')}
        </Button>
      </div>

      {/* Trip Details */}
      <div className="p-4 space-y-4">
        {/* Status Progress */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('driver.trip.status')}
              </h2>
              <Badge variant={currentStep === 'in_progress' ? 'default' : 'secondary'}>
                {t(`driver.trip.${currentStep}`)}
              </Badge>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-between">
              {(['arriving', 'arrived', 'picked_up', 'in_progress'] as const).map((step, index, arr) => (
                <div key={step} className="flex items-center flex-1">
                  <div className={`flex flex-col items-center flex-1 ${index < arr.length - 1 ? 'relative' : ''}`}>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        arr.indexOf(currentStep) >= index
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                      }`}
                    >
                      {arr.indexOf(currentStep) > index ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <span className="text-sm font-bold">{index + 1}</span>
                      )}
                    </div>
                    <p className="text-xs mt-2 text-center">{t(`driver.trip.${step}`)}</p>

                    {index < arr.length - 1 && (
                      <div
                        className={`absolute top-5 left-1/2 w-full h-0.5 ${
                          arr.indexOf(currentStep) > index
                            ? 'bg-green-500'
                            : 'bg-gray-200 dark:bg-gray-700'
                        }`}
                        style={{ transform: 'translateX(50%)' }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="mt-6">
              {currentStep === 'arriving' && (
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => handleUpdateStatus('arrived')}
                >
                  {t('driver.trip.mark_arrived')}
                </Button>
              )}
              {currentStep === 'arrived' && (
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => handleUpdateStatus('picked_up')}
                >
                  {t('driver.trip.mark_picked_up')}
                </Button>
              )}
              {currentStep === 'picked_up' && (
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700" 
                  size="lg"
                  onClick={() => handleUpdateStatus('in_progress')}
                >
                  {t('driver.trip.start_trip')}
                </Button>
              )}
              {currentStep === 'in_progress' && (
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700" 
                  size="lg"
                  onClick={() => onNavigate('driver-complete-trip')}
                >
                  {t('driver.trip.complete_trip')}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Passenger Info */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={trip.passenger_avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {trip.passenger_name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {trip.passenger_name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {trip.passenger_phone}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="icon" variant="outline" onClick={handleCallPassenger}>
                  <Phone className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="outline" onClick={handleMessagePassenger}>
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trip Info */}
        <Card>
          <CardContent className="p-4 space-y-3">
            {/* Current Destination */}
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                currentStep === 'arriving' || currentStep === 'arrived'
                  ? 'bg-green-100 dark:bg-green-900/30'
                  : 'bg-red-100 dark:bg-red-900/30'
              }`}>
                <MapPin className={`h-4 w-4 ${
                  currentStep === 'arriving' || currentStep === 'arrived'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {currentStep === 'arriving' || currentStep === 'arrived'
                    ? t('driver.trip.pickup')
                    : t('driver.trip.dropoff')}
                </p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {currentStep === 'arriving' || currentStep === 'arrived'
                    ? trip.pickup_location.address
                    : trip.dropoff_location.address}
                </p>
              </div>
            </div>

            {/* ETA & Distance */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {t('driver.trip.eta')}
                  </p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {Math.floor(trip.time_remaining / 60)} {t('common.min')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <Navigation className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {t('driver.trip.distance')}
                  </p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {(trip.distance_remaining / 1000).toFixed(1)} {t('common.km')}
                  </p>
                </div>
              </div>
            </div>

            {/* Fare */}
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {t('driver.trip.fare')}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-green-600">
                  {trip.fare.toFixed(2)} {t('currency.jod')}
                </span>
                <Badge variant={trip.payment_status === 'paid' ? 'default' : 'secondary'}>
                  {trip.payment_method}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Button */}
        <Button 
          variant="destructive" 
          className="w-full" 
          size="lg"
          onClick={() => onNavigate('driver-emergency')}
        >
          <AlertCircle className="h-5 w-5 mr-2" />
          {t('driver.trip.report_emergency')}
        </Button>
      </div>
    </div>
  );
}
