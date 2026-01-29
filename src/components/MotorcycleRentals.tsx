import { useState, useEffect } from 'react';
import { Bike, Battery, MapPin, Gauge, Clock, Zap, Navigation, Shield, Star, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { MapComponent } from './MapComponent';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

interface Motorcycle {
  id: string;
  name: string;
  type: 'sport' | 'cruiser' | 'touring' | 'adventure' | 'scooter';
  brand: string;
  cc: number;
  image: string;
  pricePerHour: number;
  pricePerDay: number;
  rating: number;
  features: string[];
  available: boolean;
  fuelType: 'petrol' | 'electric';
  transmission: 'manual' | 'automatic';
  lat: number;
  lng: number;
}

const MOTORCYCLES: Motorcycle[] = [
  {
    id: '1',
    name: 'Ninja 400',
    type: 'sport',
    brand: 'Kawasaki',
    cc: 400,
    image: 'https://images.unsplash.com/photo-1704613268754-2f25a521930b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmVudGFsJTIwc3BvcnQlMjBiaWtlfGVufDF8fHx8MTc2OTY0MDMzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 25,
    pricePerDay: 180,
    rating: 4.8,
    features: ['ABS', 'Digital Display', 'LED Lights', 'Slipper Clutch'],
    available: true,
    fuelType: 'petrol',
    transmission: 'manual',
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    id: '2',
    name: 'Harley Street 750',
    type: 'cruiser',
    brand: 'Harley-Davidson',
    cc: 750,
    image: 'https://images.unsplash.com/photo-1558980664-3a031cf67ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJsZXklMjBkYXZpZHNvbiUyMG1vdG9yY3ljbGV8ZW58MXx8fHwxNzY5NjQwMzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 35,
    pricePerDay: 250,
    rating: 4.9,
    features: ['Cruise Control', 'USB Charging', 'Premium Sound', 'Comfortable Seat'],
    available: true,
    fuelType: 'petrol',
    transmission: 'manual',
    lat: 25.2040,
    lng: 55.2715,
  },
  {
    id: '3',
    name: 'BMW R1250GS',
    type: 'adventure',
    brand: 'BMW',
    cc: 1250,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBhZHZlbnR1cmUlMjBtb3RvcmN5Y2xlfGVufDF8fHx8MTc2OTY0MDMzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 45,
    pricePerDay: 320,
    rating: 4.9,
    features: ['Ride Modes', 'Traction Control', 'Panniers', 'GPS Navigation'],
    available: true,
    fuelType: 'petrol',
    transmission: 'manual',
    lat: 25.2055,
    lng: 55.2720,
  },
  {
    id: '4',
    name: 'Honda PCX Electric',
    type: 'scooter',
    brand: 'Honda',
    cc: 0,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHNjb290ZXIlMjBtb3Rvb3xlbnwxfHx8fDE3Njk2NDAzMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 15,
    pricePerDay: 100,
    rating: 4.7,
    features: ['Eco-Friendly', 'Silent Operation', 'Fast Charging', 'Storage Compartment'],
    available: true,
    fuelType: 'electric',
    transmission: 'automatic',
    lat: 25.2035,
    lng: 55.2695,
  },
  {
    id: '5',
    name: 'Yamaha MT-09',
    type: 'sport',
    brand: 'Yamaha',
    cc: 900,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YW1haGElMjBzcG9ydCUyMG1vdG9yY3ljbGV8ZW58MXx8fHwxNzY5NjQwMzMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 30,
    pricePerDay: 220,
    rating: 4.8,
    features: ['Triple Cylinder', 'Quick Shifter', 'TFT Display', 'Ride Modes'],
    available: true,
    fuelType: 'petrol',
    transmission: 'manual',
    lat: 25.2060,
    lng: 55.2680,
  },
];

export function MotorcycleRentals() {
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(null);
  const [rentalDuration, setRentalDuration] = useState<'hourly' | 'daily'>('hourly');
  const [hours, setHours] = useState(1);
  const [days, setDays] = useState(1);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterType, setFilterType] = useState<string>('all');
  const [includeHelmet, setIncludeHelmet] = useState(true);
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [activeRental, setActiveRental] = useState<{ bike: Motorcycle; startTime: number } | null>(null);
  const [rentalTime, setRentalTime] = useState(0);

  // Timer for active rental
  useEffect(() => {
    let interval: any;
    if (activeRental) {
      interval = setInterval(() => {
        setRentalTime(Math.floor((Date.now() - activeRental.startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeRental]);

  const filteredBikes =
    filterType === 'all'
      ? MOTORCYCLES
      : MOTORCYCLES.filter((bike) => bike.type === filterType);

  const calculatePrice = () => {
    if (!selectedBike) return 0;
    let basePrice = rentalDuration === 'hourly' 
      ? selectedBike.pricePerHour * hours 
      : selectedBike.pricePerDay * days;
    
    if (includeHelmet) basePrice += 5;
    if (includeInsurance) basePrice += rentalDuration === 'hourly' ? 10 * hours : 50 * days;
    
    return basePrice;
  };

  const handleRentBike = () => {
    if (!selectedBike) return;
    
    setActiveRental({
      bike: selectedBike,
      startTime: Date.now(),
    });
    
    toast.success(`🏍️ ${selectedBike.name} rented successfully!`);
    setSelectedBike(null);
  };

  const handleEndRental = () => {
    if (!activeRental) return;
    
    const duration = Math.floor(rentalTime / 60);
    const cost = calculatePrice();
    
    toast.success(`🏁 Rental ended! Duration: ${duration} mins | Total: AED ${cost}`);
    setActiveRental(null);
    setRentalTime(0);
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'sport': return '🏍️';
      case 'cruiser': return '🛵';
      case 'touring': return '🏍️';
      case 'adventure': return '⛰️';
      case 'scooter': return '🛴';
      default: return '🏍️';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 p-8 md:p-12 text-white shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center"
            >
              <Bike className="w-8 h-8" />
            </motion.div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Motorcycle Rentals</h1>
              <p className="text-white/90 mt-1">Ride the freedom</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-6">
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <Gauge className="w-3 h-3 mr-1" />
              Sport & Cruiser
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <Shield className="w-3 h-3 mr-1" />
              Full Insurance
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <Zap className="w-3 h-3 mr-1" />
              Electric Options
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Active Rental Card */}
      <AnimatePresence>
        {activeRental && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
          >
            <Card className="bg-gradient-to-br from-green-500 to-teal-600 text-white border-0 shadow-2xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <Bike className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/80">Currently Riding</p>
                      <h3 className="text-xl font-bold">{activeRental.bike.name}</h3>
                    </div>
                  </div>
                  <Badge className="bg-white/20 text-white border-0 text-lg px-4 py-2">
                    <Clock className="w-4 h-4 mr-2" />
                    {formatTime(rentalTime)}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-3">
                    <p className="text-xs text-white/70 mb-1">Type</p>
                    <p className="font-semibold capitalize">{activeRental.bike.type}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-3">
                    <p className="text-xs text-white/70 mb-1">Engine</p>
                    <p className="font-semibold">{activeRental.bike.cc}cc</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-3">
                    <p className="text-xs text-white/70 mb-1">Fuel</p>
                    <p className="font-semibold capitalize">{activeRental.bike.fuelType}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-lg p-3">
                    <p className="text-xs text-white/70 mb-1">Gear</p>
                    <p className="font-semibold capitalize">{activeRental.bike.transmission}</p>
                  </div>
                </div>
                <Button
                  onClick={handleEndRental}
                  variant="secondary"
                  className="w-full bg-white text-red-600 hover:bg-gray-100"
                >
                  End Rental
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Section */}
      <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-white/20 shadow-xl">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'All Bikes', icon: '🏍️' },
              { value: 'sport', label: 'Sport', icon: '🏍️' },
              { value: 'cruiser', label: 'Cruiser', icon: '🛵' },
              { value: 'adventure', label: 'Adventure', icon: '⛰️' },
              { value: 'scooter', label: 'Scooter', icon: '🛴' },
            ].map((type) => (
              <Button
                key={type.value}
                variant={filterType === type.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterType(type.value)}
                className={
                  filterType === type.value
                    ? 'bg-gradient-to-r from-orange-500 to-red-500'
                    : ''
                }
              >
                <span className="mr-1">{type.icon}</span>
                {type.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Motorcycles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBikes.map((bike, idx) => (
          <motion.div
            key={bike.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-white/20 hover:shadow-2xl transition-all overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <Badge className="bg-white/90 text-gray-900 border-0">
                    <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                    {bike.rating}
                  </Badge>
                  {bike.fuelType === 'electric' && (
                    <Badge className="bg-green-500/90 text-white border-0">
                      <Zap className="w-3 h-3 mr-1" />
                      Electric
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-4xl">{getTypeIcon(bike.type)}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-1">{bike.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {bike.brand} • {bike.cc > 0 ? `${bike.cc}cc` : 'Electric'} • {bike.transmission}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {bike.features.slice(0, 3).map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {bike.features.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{bike.features.length - 3} more
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 text-center">
                    <Clock className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Hourly</p>
                    <p className="font-bold text-orange-600">AED {bike.pricePerHour}</p>
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 text-center">
                    <Calendar className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Daily</p>
                    <p className="font-bold text-red-600">AED {bike.pricePerDay}</p>
                  </div>
                </div>

                <Button
                  onClick={() => setSelectedBike(bike)}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 group-hover:shadow-lg"
                  disabled={!bike.available || !!activeRental}
                >
                  {activeRental ? 'Already Riding' : 'Rent Now'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Rental Details Modal */}
      <AnimatePresence>
        {selectedBike && !activeRental && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedBike(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <Card className="bg-white dark:bg-gray-800 shadow-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bike className="w-5 h-5" />
                    Rent {selectedBike.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative h-64 rounded-xl overflow-hidden">
                    <img
                      src={selectedBike.image}
                      alt={selectedBike.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Rental Duration</Label>
                      <RadioGroup
                        value={rentalDuration}
                        onValueChange={(value: any) => setRentalDuration(value)}
                        className="grid grid-cols-2 gap-4 mt-2"
                      >
                        <div>
                          <RadioGroupItem value="hourly" id="hourly" className="peer sr-only" />
                          <Label
                            htmlFor="hourly"
                            className="flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer"
                          >
                            <Clock className="mb-2 h-6 w-6" />
                            <span className="font-semibold">Hourly</span>
                            <span className="text-sm text-muted-foreground">
                              AED {selectedBike.pricePerHour}/hr
                            </span>
                          </Label>
                        </div>
                        <div>
                          <RadioGroupItem value="daily" id="daily" className="peer sr-only" />
                          <Label
                            htmlFor="daily"
                            className="flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer"
                          >
                            <Calendar className="mb-2 h-6 w-6" />
                            <span className="font-semibold">Daily</span>
                            <span className="text-sm text-muted-foreground">
                              AED {selectedBike.pricePerDay}/day
                            </span>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {rentalDuration === 'hourly' ? (
                      <div>
                        <Label htmlFor="hours">Number of Hours</Label>
                        <Input
                          id="hours"
                          type="number"
                          min="1"
                          max="24"
                          value={hours}
                          onChange={(e) => setHours(parseInt(e.target.value) || 1)}
                          className="mt-2"
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="startDate">Start Date</Label>
                          <Input
                            id="startDate"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="days">Number of Days</Label>
                          <Input
                            id="days"
                            type="number"
                            min="1"
                            max="30"
                            value={days}
                            onChange={(e) => setDays(parseInt(e.target.value) || 1)}
                            className="mt-2"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <Label>Add-ons</Label>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="helmet"
                          checked={includeHelmet}
                          onCheckedChange={(checked) => setIncludeHelmet(checked as boolean)}
                        />
                        <label htmlFor="helmet" className="text-sm cursor-pointer flex-1">
                          Include Helmet (+AED 5)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="insurance"
                          checked={includeInsurance}
                          onCheckedChange={(checked) => setIncludeInsurance(checked as boolean)}
                        />
                        <label htmlFor="insurance" className="text-sm cursor-pointer flex-1">
                          Full Insurance Coverage (+AED{' '}
                          {rentalDuration === 'hourly' ? `${10 * hours}` : `${50 * days}`})
                        </label>
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Total Price</span>
                        <span className="text-3xl font-bold">AED {calculatePrice()}</span>
                      </div>
                      <p className="text-xs mt-1 text-white/80">
                        {rentalDuration === 'hourly'
                          ? `${hours} hour${hours > 1 ? 's' : ''}`
                          : `${days} day${days > 1 ? 's' : ''}`}
                        {' '} rental
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setSelectedBike(null)} className="flex-1">
                      Cancel
                    </Button>
                    <Button
                      onClick={handleRentBike}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-red-500"
                    >
                      Confirm Rental
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
