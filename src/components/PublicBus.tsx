import { useState } from 'react';
import { Bus, MapPin, Clock, Navigation, Route, Calendar, Search, Info, Ticket, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapComponent } from './MapComponent';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

interface BusRoute {
  id: string;
  number: string;
  name: string;
  from: string;
  to: string;
  duration: string;
  distance: string;
  fare: number;
  stops: number;
  frequency: string;
  operatingHours: string;
  color: string;
}

interface BusStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  routes: string[];
}

interface Schedule {
  routeId: string;
  departures: string[];
}

const POPULAR_ROUTES: BusRoute[] = [
  {
    id: 'r1',
    number: '101',
    name: 'Downtown Express',
    from: 'Al Ras Station',
    to: 'Dubai Marina',
    duration: '45 min',
    distance: '28 km',
    fare: 5.0,
    stops: 15,
    frequency: 'Every 10 mins',
    operatingHours: '5:00 AM - 12:00 AM',
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 'r2',
    number: '201',
    name: 'Airport Connector',
    from: 'Deira City Center',
    to: 'DXB Terminal 3',
    duration: '30 min',
    distance: '15 km',
    fare: 7.0,
    stops: 8,
    frequency: 'Every 15 mins',
    operatingHours: '24/7',
    color: 'from-green-500 to-green-700',
  },
  {
    id: 'r3',
    number: '301',
    name: 'Beach Route',
    from: 'Mall of Emirates',
    to: 'JBR Beach',
    duration: '25 min',
    distance: '12 km',
    fare: 4.0,
    stops: 10,
    frequency: 'Every 12 mins',
    operatingHours: '6:00 AM - 11:00 PM',
    color: 'from-cyan-500 to-cyan-700',
  },
  {
    id: 'r4',
    number: '401',
    name: 'Business Bay Loop',
    from: 'DIFC',
    to: 'Business Bay',
    duration: '20 min',
    distance: '8 km',
    fare: 3.5,
    stops: 12,
    frequency: 'Every 8 mins',
    operatingHours: '5:30 AM - 1:00 AM',
    color: 'from-purple-500 to-purple-700',
  },
  {
    id: 'r5',
    number: '501',
    name: 'University Express',
    from: 'Knowledge Village',
    to: 'Dubai Knowledge Park',
    duration: '15 min',
    distance: '6 km',
    fare: 3.0,
    stops: 6,
    frequency: 'Every 20 mins',
    operatingHours: '6:00 AM - 10:00 PM',
    color: 'from-amber-500 to-amber-700',
  },
];

const BUS_STOPS: BusStop[] = [
  { id: 's1', name: 'Al Ras Station', lat: 25.2698, lng: 55.3073, routes: ['101', '201'] },
  { id: 's2', name: 'Dubai Marina', lat: 25.0805, lng: 55.1391, routes: ['101', '301'] },
  { id: 's3', name: 'Deira City Center', lat: 25.2522, lng: 55.3313, routes: ['201'] },
  { id: 's4', name: 'Mall of Emirates', lat: 25.1181, lng: 55.2008, routes: ['301'] },
  { id: 's5', name: 'DIFC', lat: 25.2138, lng: 55.2789, routes: ['401'] },
  { id: 's6', name: 'Knowledge Village', lat: 25.1035, lng: 55.1716, routes: ['501'] },
];

const SCHEDULES: Schedule[] = [
  {
    routeId: 'r1',
    departures: ['5:00', '5:10', '5:20', '5:30', '5:40', '5:50', '6:00', '6:10', '6:20', '6:30'],
  },
  {
    routeId: 'r2',
    departures: ['5:15', '5:30', '5:45', '6:00', '6:15', '6:30', '6:45', '7:00', '7:15', '7:30'],
  },
  {
    routeId: 'r3',
    departures: ['6:00', '6:12', '6:24', '6:36', '6:48', '7:00', '7:12', '7:24', '7:36', '7:48'],
  },
  {
    routeId: 'r4',
    departures: ['5:30', '5:38', '5:46', '5:54', '6:02', '6:10', '6:18', '6:26', '6:34', '6:42'],
  },
  {
    routeId: 'r5',
    departures: ['6:00', '6:20', '6:40', '7:00', '7:20', '7:40', '8:00', '8:20', '8:40', '9:00'],
  },
];

export function PublicBus() {
  const [selectedRoute, setSelectedRoute] = useState<BusRoute | null>(null);
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [activeTab, setActiveTab] = useState('routes');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleRouteSelect = (route: BusRoute) => {
    setSelectedRoute(route);
    setActiveTab('schedule');
  };

  const handleBuyTicket = (route: BusRoute) => {
    toast.success(`🎫 Ticket purchased for Route ${route.number} - AED ${route.fare}`);
  };

  const handleSearchRoute = () => {
    if (!searchFrom || !searchTo) {
      toast.error('Please enter both pickup and destination');
      return;
    }
    toast.info('🔍 Searching available routes...');
    setActiveTab('routes');
  };

  const getScheduleForRoute = (routeId: string) => {
    return SCHEDULES.find((s) => s.routeId === routeId);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 p-8 md:p-12 text-white shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={{ 
                x: [0, 10, 0],
                transition: { duration: 2, repeat: Infinity }
              }}
              className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center"
            >
              <Bus className="w-8 h-8" />
            </motion.div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Public Bus Service</h1>
              <p className="text-white/90 mt-1">Smart city transportation</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-6">
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <Clock className="w-3 h-3 mr-1" />
              Real-time Tracking
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <Ticket className="w-3 h-3 mr-1" />
              Digital Tickets
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <MapPin className="w-3 h-3 mr-1" />
              50+ Routes
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Route Planner */}
      <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-white/20 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="w-5 h-5" />
            Plan Your Journey
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from">From</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-blue-500" />
                <Input
                  id="from"
                  placeholder="Starting location"
                  className="pl-10"
                  value={searchFrom}
                  onChange={(e) => setSearchFrom(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-green-500" />
                <Input
                  id="to"
                  placeholder="Destination"
                  className="pl-10"
                  value={searchTo}
                  onChange={(e) => setSearchTo(e.target.value)}
                />
              </div>
            </div>
          </div>
          <Button onClick={handleSearchRoute} className="w-full bg-gradient-to-r from-blue-500 to-cyan-500">
            <Search className="w-4 h-4 mr-2" />
            Search Routes
          </Button>
        </CardContent>
      </Card>

      {/* Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl">
          <TabsTrigger value="routes">Routes</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="map">Map</TabsTrigger>
        </TabsList>

        {/* Routes Tab */}
        <TabsContent value="routes" className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {POPULAR_ROUTES.map((route, idx) => (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-white/20 hover:shadow-2xl transition-all cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${route.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                          {route.number}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{route.name}</h3>
                          <p className="text-sm text-muted-foreground">{route.frequency}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-700 dark:text-green-400">
                        {route.operatingHours}
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="font-medium">{route.from}</span>
                      </div>
                      <div className="ml-1 border-l-2 border-dashed border-gray-300 h-4" />
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="font-medium">{route.to}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-2">
                        <Clock className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                        <p className="text-xs font-medium">{route.duration}</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-2">
                        <Route className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                        <p className="text-xs font-medium">{route.stops} stops</p>
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-2">
                        <MapPin className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                        <p className="text-xs font-medium">{route.distance}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-teal-600">AED {route.fare}</span>
                        <span className="text-xs text-muted-foreground ml-1">/ ride</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRouteSelect(route)}
                          className="group-hover:scale-105 transition-transform"
                        >
                          <Info className="w-4 h-4 mr-1" />
                          Details
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleBuyTicket(route)}
                          className="bg-gradient-to-r from-teal-500 to-cyan-500 group-hover:scale-105 transition-transform"
                        >
                          <Ticket className="w-4 h-4 mr-1" />
                          Buy
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-4">
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Bus Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="route-select">Select Route</Label>
                <Select
                  value={selectedRoute?.id || ''}
                  onValueChange={(value) => {
                    const route = POPULAR_ROUTES.find((r) => r.id === value);
                    if (route) setSelectedRoute(route);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a route" />
                  </SelectTrigger>
                  <SelectContent>
                    {POPULAR_ROUTES.map((route) => (
                      <SelectItem key={route.id} value={route.id}>
                        Route {route.number} - {route.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date-select">Select Date</Label>
                <Input
                  id="date-select"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {selectedRoute && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${selectedRoute.color} text-white`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg">
                          {selectedRoute.number}
                        </div>
                        <div>
                          <h3 className="font-bold">{selectedRoute.name}</h3>
                          <p className="text-sm text-white/80">{selectedRoute.from} → {selectedRoute.to}</p>
                        </div>
                      </div>
                      <Badge className="bg-white/20 text-white border-0">
                        {selectedRoute.frequency}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Departure Times
                    </h4>
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                      {getScheduleForRoute(selectedRoute.id)?.departures.map((time, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          className="p-3 bg-white dark:bg-gray-800 rounded-lg text-center border border-gray-200 dark:border-gray-700 hover:border-teal-500 hover:shadow-lg transition-all cursor-pointer"
                        >
                          <p className="font-mono font-semibold">{time}</p>
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      * Times shown are for the first stop. Add travel time for subsequent stops.
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                          Operating Hours
                        </p>
                        <p className="text-blue-700 dark:text-blue-300">
                          {selectedRoute.operatingHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Map Tab */}
        <TabsContent value="map" className="space-y-4">
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Route Map & Stops
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-96 rounded-xl overflow-hidden">
                <MapComponent
                  pickup={{ lat: 25.2048, lng: 55.2708 }}
                  destination={{ lat: 25.0805, lng: 55.1391 }}
                />
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">All Bus Stops</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {BUS_STOPS.map((stop) => (
                    <div
                      key={stop.id}
                      className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-teal-500 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white flex-shrink-0">
                          <Bus className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h5 className="font-semibold mb-1">{stop.name}</h5>
                          <div className="flex flex-wrap gap-1">
                            {stop.routes.map((route) => (
                              <Badge key={route} variant="secondary" className="text-xs">
                                {route}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white border-0">
          <CardContent className="p-6 text-center">
            <Bus className="w-8 h-8 mx-auto mb-2" />
            <p className="text-2xl font-bold">50+</p>
            <p className="text-sm text-white/80">Active Routes</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-500 to-green-700 text-white border-0">
          <CardContent className="p-6 text-center">
            <MapPin className="w-8 h-8 mx-auto mb-2" />
            <p className="text-2xl font-bold">200+</p>
            <p className="text-sm text-white/80">Bus Stops</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-700 text-white border-0">
          <CardContent className="p-6 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2" />
            <p className="text-2xl font-bold">24/7</p>
            <p className="text-sm text-white/80">Service Available</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-500 to-amber-700 text-white border-0">
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 mx-auto mb-2" />
            <p className="text-2xl font-bold">4.8</p>
            <p className="text-sm text-white/80">User Rating</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
