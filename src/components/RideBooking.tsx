import { Car, Users, Moon, Plane, Leaf, Map, Repeat, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { FindRide } from './FindRide';
import { motion } from 'motion/react';

export function RideBooking() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-800 to-emerald-900 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Ride Your Way</h1>
          <p className="text-xl text-teal-100 max-w-2xl">
            Choose the perfect ride for every occasion, from daily commutes to luxury travel.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-no-repeat bg-cover" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80)' }} />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="w-full md:w-64 space-y-2">
            <h3 className="font-semibold px-4 mb-2 text-gray-500 uppercase text-xs tracking-wider">Ride Types</h3>
            <TabsList className="flex flex-col h-auto bg-transparent space-y-1 p-0">
              {[
                { id: 'all', label: 'All Rides', icon: Car },
                { id: 'private', label: 'Private Ride', icon: Car },
                { id: 'shared', label: 'Shared Ride', icon: Users },
                { id: 'women', label: 'Women-Only', icon: Users }, // Using generic icon, but handled with care
                { id: 'night', label: 'Night Ride', icon: Moon },
                { id: 'airport', label: 'Airport Transfer', icon: Plane },
                { id: 'eco', label: 'Eco Ride', icon: Leaf },
                { id: 'tourist', label: 'Tourist Ride', icon: Map },
                { id: 'return', label: 'Return Trip (Raje3)', icon: Repeat },
              ].map((type) => (
                <TabsTrigger 
                  key={type.id} 
                  value={type.id}
                  className="w-full justify-start px-4 py-3 data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700 dark:data-[state=active]:bg-teal-900/20 dark:data-[state=active]:text-teal-400 rounded-lg transition-all"
                >
                  <type.icon className="w-4 h-4 mr-3" />
                  {type.label}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <div className="mt-6 px-4">
                <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-pink-100 dark:bg-pink-900/10 dark:border-pink-900">
                    <CardContent className="p-4">
                        <h4 className="font-semibold text-pink-700 dark:text-pink-400 flex items-center gap-2">
                            <Info className="w-4 h-4" /> Women-Only
                        </h4>
                        <p className="text-xs text-pink-600 dark:text-pink-300 mt-1">
                            Verified female drivers for comfort & privacy.
                        </p>
                    </CardContent>
                </Card>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <Card>
                <CardHeader className="pb-4">
                    <TabsContent value="all" className="mt-0">
                        <CardTitle>Find a Ride</CardTitle>
                        <CardDescription>Search across all available ride options.</CardDescription>
                    </TabsContent>
                    <TabsContent value="private" className="mt-0">
                        <CardTitle>Private Ride</CardTitle>
                        <CardDescription>Door-to-door personal transport.</CardDescription>
                    </TabsContent>
                    <TabsContent value="shared" className="mt-0">
                        <CardTitle>Shared Ride</CardTitle>
                        <CardDescription>Save money by sharing your route with others.</CardDescription>
                    </TabsContent>
                     <TabsContent value="women" className="mt-0">
                        <CardTitle className="text-pink-600">Women-Only Ride</CardTitle>
                        <CardDescription>Safe and comfortable rides with verified female drivers.</CardDescription>
                    </TabsContent>
                    <TabsContent value="night" className="mt-0">
                        <CardTitle className="text-indigo-900 dark:text-indigo-400">Night Ride</CardTitle>
                        <CardDescription>Late-hour transport with enhanced safety monitoring.</CardDescription>
                    </TabsContent>
                    <TabsContent value="airport" className="mt-0">
                        <CardTitle>Airport Transfer</CardTitle>
                        <CardDescription>Reliable pickups and drop-offs for your flights.</CardDescription>
                    </TabsContent>
                    <TabsContent value="eco" className="mt-0">
                        <CardTitle className="text-green-600">Eco Ride</CardTitle>
                        <CardDescription>Environmentally friendly electric and hybrid vehicles.</CardDescription>
                    </TabsContent>
                    <TabsContent value="tourist" className="mt-0">
                        <CardTitle>Tourist Ride</CardTitle>
                        <CardDescription>Explore the city with knowledgeable local drivers.</CardDescription>
                    </TabsContent>
                     <TabsContent value="return" className="mt-0">
                        <CardTitle>Return Trip (Raje3)</CardTitle>
                        <CardDescription>Book your return journey in advance.</CardDescription>
                    </TabsContent>
                </CardHeader>
                <CardContent>
                    {/* We reuse the core FindRide logic but this could be parameterized based on the selected tab */}
                    <FindRide /> 
                </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>
    </div>
  );
}