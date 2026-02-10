/**
 * On-Demand Chauffeur Service
 * Complete functionality for instant chauffeur booking with sharing and payment splitting
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin, Clock, Users, DollarSign, Share2, CreditCard, Phone,
  MessageSquare, Star, Car, Crown, Briefcase, Shield, Zap,
  Navigation, CheckCircle, AlertCircle, Loader2, Copy, Send
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Slider } from '../ui/slider';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface VehicleCategory {
  id: string;
  name: string;
  nameAr: string;
  icon: any;
  baseRate: number; // AED per km
  minFare: number;
  description: string;
  features: string[];
  image: string;
  color: string;
  availableNow: number; // drivers available
  eta: number; // minutes
}

interface Driver {
  id: string;
  name: string;
  photo: string;
  rating: number;
  totalRides: number;
  vehicle: {
    make: string;
    model: string;
    color: string;
    plate: string;
  };
  eta: number;
  location: { lat: number; lng: number };
}

const vehicleCategories: VehicleCategory[] = [
  {
    id: 'economy',
    name: 'Economy',
    nameAr: 'اقتصادي',
    icon: Car,
    baseRate: 1.5,
    minFare: 15,
    description: 'Comfortable rides for everyday travel',
    features: ['AC', 'Clean vehicle', 'Professional driver', 'Safe ride'],
    image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=400',
    color: 'from-blue-500 to-cyan-600',
    availableNow: 24,
    eta: 3
  },
  {
    id: 'premium',
    name: 'Premium',
    nameAr: 'متميز',
    icon: Briefcase,
    baseRate: 2.5,
    minFare: 25,
    description: 'Comfortable sedans for business',
    features: ['Leather seats', 'WiFi', 'Water bottles', 'Phone charger'],
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400',
    color: 'from-slate-600 to-slate-800',
    availableNow: 12,
    eta: 5
  },
  {
    id: 'luxury',
    name: 'Luxury',
    nameAr: 'فاخر',
    icon: Crown,
    baseRate: 5.0,
    minFare: 50,
    description: 'High-end vehicles for VIP experience',
    features: ['Luxury sedans', 'Champagne', 'Privacy glass', 'Premium audio'],
    image: 'https://images.unsplash.com/photo-1764090317825-9b76e437c8d8?w=400',
    color: 'from-amber-500 to-yellow-600',
    availableNow: 5,
    eta: 7
  }
];

export function OnDemandChauffeur() {
  const [bookingType, setBookingType] = useState<'now' | 'scheduled'>('now');
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | null>(null);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [estimatedDistance, setEstimatedDistance] = useState(0);
  const [estimatedFare, setEstimatedFare] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [matchedDriver, setMatchedDriver] = useState<Driver | null>(null);
  const [rideStatus, setRideStatus] = useState<'idle' | 'searching' | 'matched' | 'arriving' | 'ongoing' | 'completed'>('idle');
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [paymentSplitOpen, setPaymentSplitOpen] = useState(false);
  const [splitCount, setSplitCount] = useState(2);

  // Calculate estimated fare
  useEffect(() => {
    if (selectedCategory && estimatedDistance > 0) {
      const fare = Math.max(
        selectedCategory.minFare,
        selectedCategory.baseRate * estimatedDistance
      );
      setEstimatedFare(fare);
    }
  }, [selectedCategory, estimatedDistance]);

  const handleCategorySelect = (category: VehicleCategory) => {
    setSelectedCategory(category);
    // Simulate distance calculation
    setTimeout(() => {
      setEstimatedDistance(Math.floor(Math.random() * 20) + 5);
    }, 500);
  };

  const handleBookNow = async () => {
    if (!selectedCategory || !pickupLocation || !dropoffLocation) {
      toast.error('Please complete all required fields');
      return;
    }

    if (bookingType === 'scheduled' && (!scheduledDate || !scheduledTime)) {
      toast.error('Please select date and time for scheduled ride');
      return;
    }

    setIsSearching(true);
    setRideStatus('searching');
    toast.info('Searching for nearby chauffeurs...');

    // Simulate driver matching
    setTimeout(() => {
      const mockDriver: Driver = {
        id: '1',
        name: 'Ahmed Al-Mansouri',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        rating: 4.9,
        totalRides: 1247,
        vehicle: {
          make: 'Toyota',
          model: 'Camry',
          color: 'Black',
          plate: 'DXB-A-12345'
        },
        eta: selectedCategory.eta,
        location: { lat: 25.2048, lng: 55.2708 }
      };

      setMatchedDriver(mockDriver);
      setRideStatus('matched');
      setIsSearching(false);
      toast.success(`Driver found! ${mockDriver.name} is ${mockDriver.eta} minutes away`);
    }, 3000);
  };

  const handleShareRide = () => {
    const shareUrl = `${window.location.origin}/share/ride/${Math.random().toString(36).substr(2, 9)}`;
    const shareText = `Join my Wassel ride! Split the fare and save money.\nFrom: ${pickupLocation}\nTo: ${dropoffLocation}\nFare: ${estimatedFare} AED\n\n${shareUrl}`;

    if (navigator.share) {
      navigator.share({
        title: 'Share Wassel Ride',
        text: shareText,
        url: shareUrl
      });
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success('Share link copied to clipboard!');
    }
  };

  const handleSplitPayment = () => {
    const splitAmount = estimatedFare / splitCount;
    toast.success(`Payment split ${splitCount} ways: ${splitAmount.toFixed(2)} AED each`);
    setPaymentSplitOpen(false);
  };

  const handleCallDriver = () => {
    if (matchedDriver) {
      toast.info(`Calling ${matchedDriver.name}...`);
      // In production, this would initiate a Twilio call
    }
  };

  const handleChatDriver = () => {
    if (matchedDriver) {
      toast.info(`Opening chat with ${matchedDriver.name}...`);
      // In production, this would open in-app chat
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-600 p-8 md:p-12 text-white"
      >
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200"
            alt="Professional chauffeur"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10">
          <motion.div
            className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-xl px-6 py-3 rounded-full mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="w-6 h-6" />
            <span className="font-semibold">On-Demand Chauffeur</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional Chauffeur Service
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Book instantly or schedule ahead. Share rides and split costs with friends.
          </p>
        </div>
      </motion.div>

      {/* Main Booking Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Booking Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Booking Type Selector */}
          <Card className="bg-white/70 backdrop-blur-xl border-white/20">
            <CardHeader>
              <CardTitle>Choose Your Ride</CardTitle>
              <CardDescription>Book now or schedule for later</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs value={bookingType} onValueChange={(v) => setBookingType(v as 'now' | 'scheduled')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="now" className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Book Now
                  </TabsTrigger>
                  <TabsTrigger value="scheduled" className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Schedule
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="now" className="space-y-4 mt-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Instant Pickup</span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-500 mt-1">
                      Get a chauffeur in 3-7 minutes
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="scheduled" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Date</Label>
                      <Input
                        type="date"
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <Label>Time</Label>
                      <Input
                        type="time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Locations */}
              <div className="space-y-4">
                <div>
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-600" />
                    Pickup Location
                  </Label>
                  <Input
                    placeholder="Enter pickup address"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-red-600" />
                    Drop-off Location
                  </Label>
                  <Input
                    placeholder="Enter destination"
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Passengers */}
              <div>
                <Label className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Number of Passengers
                </Label>
                <Select value={passengers.toString()} onValueChange={(v) => setPassengers(parseInt(v))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? 'Passenger' : 'Passengers'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Categories */}
          <Card className="bg-white/70 backdrop-blur-xl border-white/20">
            <CardHeader>
              <CardTitle>Select Vehicle Category</CardTitle>
              <CardDescription>Choose the comfort level that suits you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {vehicleCategories.map((category) => (
                <motion.div
                  key={category.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleCategorySelect(category)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedCategory?.id === category.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{category.name}</h3>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">
                            {estimatedFare > 0 && selectedCategory?.id === category.id
                              ? `${estimatedFare.toFixed(0)} AED`
                              : `${category.minFare}+ AED`}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {category.baseRate} AED/km
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {category.features.slice(0, 3).map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                            <Car className="w-4 h-4" />
                            {category.availableNow} available
                          </span>
                          <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                            <Clock className="w-4 h-4" />
                            {category.eta} min ETA
                          </span>
                        </div>
                        {selectedCategory?.id === category.id && (
                          <CheckCircle className="w-5 h-5 text-primary" />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary & Actions */}
        <div className="space-y-6">
          {/* Fare Summary */}
          <Card className="bg-white/70 backdrop-blur-xl border-white/20 sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Fare Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {estimatedDistance > 0 && selectedCategory && (
                <>
                  <div className="space-y-2 pb-4 border-b">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Distance</span>
                      <span className="font-semibold">{estimatedDistance} km</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Base Fare</span>
                      <span className="font-semibold">{selectedCategory.minFare} AED</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Distance Charge</span>
                      <span className="font-semibold">
                        {(selectedCategory.baseRate * estimatedDistance).toFixed(2)} AED
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Estimated Total</span>
                    <span className="text-primary text-2xl">{estimatedFare.toFixed(2)} AED</span>
                  </div>
                </>
              )}

              {!selectedCategory && (
                <div className="text-center py-8 text-muted-foreground">
                  <Car className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Select a vehicle category to see fare estimate</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t">
                <Button
                  onClick={handleBookNow}
                  disabled={!selectedCategory || !pickupLocation || !dropoffLocation || isSearching}
                  className="w-full h-12 text-lg font-semibold"
                  size="lg"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Finding Chauffeur...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      Book {bookingType === 'now' ? 'Now' : 'Scheduled Ride'}
                    </>
                  )}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setShareDialogOpen(true)}
                  disabled={!selectedCategory}
                  className="w-full"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Ride
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setPaymentSplitOpen(true)}
                  disabled={!selectedCategory}
                  className="w-full"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Split Payment
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Safety Features */}
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                <Shield className="w-5 h-5" />
                Safety First
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-green-600 dark:text-green-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Verified & background-checked drivers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Real-time GPS tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>24/7 emergency support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Share trip with friends/family</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Driver Matched - Tracking Modal */}
      <AnimatePresence>
        {matchedDriver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setMatchedDriver(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-3xl p-8 max-w-md w-full"
            >
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Driver Found!</h2>
                <p className="text-muted-foreground">Your chauffeur is on the way</p>
              </div>

              <Card className="mb-6">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4 mb-4">
                    <ImageWithFallback
                      src={matchedDriver.photo}
                      alt={matchedDriver.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{matchedDriver.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{matchedDriver.rating} ({matchedDriver.totalRides} rides)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vehicle</span>
                      <span className="font-semibold">
                        {matchedDriver.vehicle.make} {matchedDriver.vehicle.model}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Color</span>
                      <span className="font-semibold">{matchedDriver.vehicle.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Plate</span>
                      <span className="font-semibold font-mono">{matchedDriver.vehicle.plate}</span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                        Arriving in
                      </span>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {matchedDriver.eta} min
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={handleCallDriver} className="h-12">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Driver
                </Button>
                <Button variant="outline" onClick={handleChatDriver} className="h-12">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>

              <Button
                variant="ghost"
                onClick={() => setMatchedDriver(null)}
                className="w-full mt-3"
              >
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Ride Dialog */}
      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Share This Ride
            </DialogTitle>
            <DialogDescription>
              Invite friends to join and split the fare
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-sm font-semibold mb-2">Trip Details</p>
              <div className="text-xs space-y-1 text-muted-foreground">
                <p>From: {pickupLocation || 'Not set'}</p>
                <p>To: {dropoffLocation || 'Not set'}</p>
                <p>Estimated Fare: {estimatedFare} AED</p>
              </div>
            </div>

            <Button onClick={handleShareRide} className="w-full" size="lg">
              <Send className="w-4 h-4 mr-2" />
              Share via WhatsApp / SMS
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                const url = `${window.location.origin}/share/ride/${Math.random().toString(36).substr(2, 9)}`;
                navigator.clipboard.writeText(url);
                toast.success('Link copied!');
              }}
              className="w-full"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy Share Link
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Split Payment Dialog */}
      <Dialog open={paymentSplitOpen} onOpenChange={setPaymentSplitOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Split Payment
            </DialogTitle>
            <DialogDescription>
              Divide the fare among passengers
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div>
              <Label>Number of People</Label>
              <Slider
                value={[splitCount]}
                onValueChange={(v) => setSplitCount(v[0])}
                min={2}
                max={6}
                step={1}
                className="mt-2"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>2 people</span>
                <span className="font-semibold text-primary">{splitCount} people</span>
                <span>6 people</span>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Each person pays</p>
                <p className="text-3xl font-bold text-primary">
                  {(estimatedFare / splitCount).toFixed(2)} AED
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Total: {estimatedFare} AED ÷ {splitCount}
                </p>
              </div>
            </div>

            <Button onClick={handleSplitPayment} className="w-full" size="lg">
              Confirm Split Payment
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
