import { Leaf, Map, Repeat, CalendarCheck, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { SubscriptionPlans } from './revenue/SubscriptionPlans';
import { FindRide } from './FindRide';
import { ImageWithFallback } from './figma/ImageWithFallback';

function TouristRide() {
    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
                {[
                    { title: "City Highlights", img: "https://images.unsplash.com/photo-1512453979798-5ea904ac66de?auto=format&fit=crop&q=80", desc: "4-hour tour of main attractions" },
                    { title: "Desert Safari", img: "https://images.unsplash.com/photo-1451290337906-ac938fc89bce?auto=format&fit=crop&q=80", desc: "Off-road adventure & camp" },
                    { title: "Cultural Heritage", img: "https://images.unsplash.com/photo-1578556730533-33924376c946?auto=format&fit=crop&q=80", desc: "Museums & historical sites" }
                ].map((tour, i) => (
                    <Card key={i} className="overflow-hidden cursor-pointer hover:shadow-lg transition-all">
                        <div className="h-40 w-full relative">
                            <ImageWithFallback src={tour.img} alt={tour.title} className="w-full h-full object-cover" />
                        </div>
                        <CardHeader>
                            <CardTitle>{tour.title}</CardTitle>
                            <CardDescription>{tour.desc}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button className="w-full" variant="outline">View Details</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-lg text-center">
                <p>Custom tours available. <Button variant="link">Contact a local guide</Button></p>
            </div>
        </div>
    )
}

function ReturnTrip() {
    return (
        <div className="space-y-4">
             <div className="p-4 bg-teal-50 dark:bg-teal-900/10 rounded-lg border border-teal-100 dark:border-teal-900">
                <h3 className="font-semibold text-teal-800 dark:text-teal-300 flex items-center gap-2">
                    <Repeat className="w-5 h-5" /> Raje3 (راجع) Feature
                </h3>
                <p className="text-sm text-teal-700 dark:text-teal-400 mt-1">
                   Book a round trip and get guaranteed availability for your return journey. Perfect for intercity travel.
                </p>
            </div>
            {/* FindRide implicitly handles searching, but here we emphasize the Return aspect. 
                In a real app, this would pre-fill round-trip logic. */}
            <FindRide />
        </div>
    )
}

function EcoRide() {
    return (
        <div className="space-y-4">
             <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-900">
                <h3 className="font-semibold text-green-800 dark:text-green-300 flex items-center gap-2">
                    <Leaf className="w-5 h-5" /> Go Green
                </h3>
                <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                   Every Eco Ride reduces carbon emissions by an average of 3kg.
                </p>
            </div>
            <FindRide />
        </div>
    )
}

export function LifestyleServices() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-green-600 to-teal-700 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Lifestyle & Community</h1>
          <p className="text-xl text-green-100 max-w-2xl">
            More than just a ride. Experience the city and travel sustainably.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-no-repeat bg-cover" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80)' }} />
      </div>

      <Tabs defaultValue="eco" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1">
          <TabsTrigger value="eco" className="py-3">Eco Ride</TabsTrigger>
          <TabsTrigger value="tourist" className="py-3">Tourist Ride</TabsTrigger>
          <TabsTrigger value="return" className="py-3">Return Trip (Raje3)</TabsTrigger>
          <TabsTrigger value="subscription" className="py-3">Subscriptions</TabsTrigger>
        </TabsList>

        <div className="mt-8">
            <TabsContent value="eco">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Leaf className="w-5 h-5 text-green-600" /> Eco Ride</CardTitle>
                        <CardDescription>Fuel-efficient and electric vehicle options.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <EcoRide />
                    </CardContent>
                </Card>
            </TabsContent>
            
            <TabsContent value="tourist">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Camera className="w-5 h-5 text-orange-600" /> Tourist Ride</CardTitle>
                        <CardDescription>Local city exploration and guided tours.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <TouristRide />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="return">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Repeat className="w-5 h-5 text-teal-600" /> Return Trip (Raje3)</CardTitle>
                        <CardDescription>Go & return from same city with ease.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ReturnTrip />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="subscription">
                 <SubscriptionPlans />
            </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}