import { Package, Calendar, Truck, Box, Layers, Clock, MapPin, Building, ArrowRight, Wallet, PartyPopper, Sofa, CreditCard, ShoppingBag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Sub-components for each tab
function OnDemandCourier() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  const handleBook = () => {
    toast.success('Courier requested! A driver will arrive shortly.');
  };

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Pickup Location</Label>
          <Input placeholder="Enter pickup address" value={pickup} onChange={e => setPickup(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Dropoff Location</Label>
          <Input placeholder="Enter dropoff address" value={dropoff} onChange={e => setDropoff(e.target.value)} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Package Size</Label>
        <Select defaultValue="small">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="small">Small (Document/Keys)</SelectItem>
            <SelectItem value="medium">Medium (Box/Bag)</SelectItem>
            <SelectItem value="large">Large (Electronics/Appliances)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button onClick={handleBook} className="w-full bg-blue-600 hover:bg-blue-700">Find Courier</Button>
    </div>
  );
}

function ScheduledDelivery() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Date</Label>
          <Input type="date" />
        </div>
        <div className="space-y-2">
          <Label>Time Window</Label>
          <Select defaultValue="morning">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="morning">Morning (8am - 12pm)</SelectItem>
              <SelectItem value="afternoon">Afternoon (12pm - 5pm)</SelectItem>
              <SelectItem value="evening">Evening (5pm - 9pm)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button className="w-full bg-teal-600 hover:bg-teal-700">Schedule Delivery</Button>
    </div>
  );
}

function IntercityLogistics() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>From City</Label>
          <Input placeholder="e.g. Dubai" />
        </div>
        <div className="space-y-2">
          <Label>To City</Label>
          <Input placeholder="e.g. Riyadh" />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Cargo Type</Label>
        <Select defaultValue="general">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="general">General Cargo</SelectItem>
            <SelectItem value="perishable">Perishable Goods</SelectItem>
            <SelectItem value="fragile">Fragile Items</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Get Quote</Button>
    </div>
  );
}

function BulkTransport() {
  return (
    <div className="space-y-4">
      <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
        <h3 className="font-semibold mb-2">Business & Bulk Solutions</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Need to move multiple pallets or a full truckload? Our bulk transport service connects you with verified fleet operators.
        </p>
        <Button variant="outline" className="w-full">Contact Sales for Bulk Rates</Button>
      </div>
    </div>
  );
}

// Business Hub Components
function MerchantDelivery() {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <Label>Store Name</Label>
                <Input placeholder="Your Business Name" />
            </div>
            <div className="space-y-2">
                <Label>Delivery Radius</Label>
                <Select defaultValue="5km">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="5km">Local (5km)</SelectItem>
                        <SelectItem value="15km">City Wide (15km)</SelectItem>
                        <SelectItem value="nationwide">Nationwide</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Setup Merchant Account</Button>
        </div>
    )
}

function EventTransport() {
    return (
        <div className="space-y-4">
             <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Event Type</Label>
                    <Input placeholder="Wedding, Conference, etc." />
                </div>
                <div className="space-y-2">
                    <Label>Expected Guests</Label>
                    <Input type="number" placeholder="50" />
                </div>
            </div>
            <Button className="w-full bg-purple-600 hover:bg-purple-700">Plan Event Logistics</Button>
        </div>
    )
}

function MovingAssistance() {
    return (
        <div className="space-y-4">
             <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Current Home Size</Label>
                    <Select defaultValue="studio">
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="studio">Studio</SelectItem>
                            <SelectItem value="1bhk">1 Bedroom</SelectItem>
                            <SelectItem value="2bhk">2 Bedrooms</SelectItem>
                            <SelectItem value="villa">Villa</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Move Date</Label>
                    <Input type="date" />
                </div>
            </div>
            <Button className="w-full bg-orange-600 hover:bg-orange-700">Get Moving Quote</Button>
        </div>
    )
}

export function LogisticsHub() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 to-slate-900 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Logistics & Transport</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            From same-day courier to heavy freight, we move your world.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-no-repeat bg-cover" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80)' }} />
      </div>

      <Tabs defaultValue="courier" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto p-1">
          <TabsTrigger value="courier" className="py-3">On-Demand Courier</TabsTrigger>
          <TabsTrigger value="scheduled" className="py-3">Scheduled</TabsTrigger>
          <TabsTrigger value="intercity" className="py-3">Intercity</TabsTrigger>
          <TabsTrigger value="bulk" className="py-3">Bulk & Freight</TabsTrigger>
          <TabsTrigger value="business" className="py-3">Business & Utility</TabsTrigger>
        </TabsList>

        <div className="mt-8 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <TabsContent value="courier">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-blue-600" /> Same-Day Courier</CardTitle>
                  <CardDescription>Instant delivery for documents and small packages.</CardDescription>
                </CardHeader>
                <CardContent>
                  <OnDemandCourier />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="scheduled">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5 text-teal-600" /> Scheduled Delivery</CardTitle>
                  <CardDescription>Plan your deliveries ahead of time for guaranteed slots.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScheduledDelivery />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="intercity">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><MapPin className="w-5 h-5 text-indigo-600" /> Intercity Transport</CardTitle>
                  <CardDescription>Reliable city-to-city transport for goods and cargo.</CardDescription>
                </CardHeader>
                <CardContent>
                  <IntercityLogistics />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bulk">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Layers className="w-5 h-5 text-gray-600" /> Bulk & Freight</CardTitle>
                  <CardDescription>Multi-package and heavy load solutions.</CardDescription>
                </CardHeader>
                <CardContent>
                  <BulkTransport />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="business">
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Business Solutions</CardTitle>
                        <CardDescription>Specialized services for commercial needs</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Tabs defaultValue="merchant" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="merchant">Merchant</TabsTrigger>
                                <TabsTrigger value="event">Event</TabsTrigger>
                                <TabsTrigger value="moving">Moving</TabsTrigger>
                            </TabsList>
                            <TabsContent value="merchant" className="pt-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <ShoppingBag className="w-5 h-5 text-emerald-600" />
                                    <h3 className="font-semibold">Merchant Delivery</h3>
                                </div>
                                <MerchantDelivery />
                            </TabsContent>
                            <TabsContent value="event" className="pt-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <PartyPopper className="w-5 h-5 text-purple-600" />
                                    <h3 className="font-semibold">Event Transport</h3>
                                </div>
                                <EventTransport />
                            </TabsContent>
                            <TabsContent value="moving" className="pt-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <Sofa className="w-5 h-5 text-orange-600" />
                                    <h3 className="font-semibold">Moving Assistance</h3>
                                </div>
                                <MovingAssistance />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </TabsContent>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Why use Wassel Logistics?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg h-fit">
                    <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium">Real-time Tracking</h4>
                    <p className="text-sm text-gray-500">Track your package every step of the way.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg h-fit">
                    <Wallet className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-medium">Cashless Collection</h4>
                    <p className="text-sm text-gray-500">Secure digital payments and settlements.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg h-fit">
                    <Building className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-medium">Last-Mile Solutions</h4>
                    <p className="text-sm text-gray-500">Efficient final-step delivery for businesses.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-0">
              <CardHeader>
                <CardTitle>Business Partner?</CardTitle>
                <CardDescription className="text-indigo-100">
                  Join our network for exclusive rates and features.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">Create Business Account</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>
    </div>
  );
}