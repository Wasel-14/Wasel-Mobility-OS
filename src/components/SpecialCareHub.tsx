import { PawPrint, Heart, Accessibility, Baby, CalendarCheck, Phone, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { PetTransport } from './PetTransport';
import { MedicalTransport } from './MedicalTransport'; // Reusing existing medical transport
import { useState } from 'react';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';

function SeniorTransport() {
    return (
        <div className="space-y-4">
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900">
                <h3 className="font-semibold text-orange-800 dark:text-orange-300 flex items-center gap-2">
                    <Heart className="w-5 h-5" /> Care-Focused Service
                </h3>
                <p className="text-sm text-orange-700 dark:text-orange-400 mt-1">
                    Drivers trained in elderly assistance. Door-through-door service available.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Pickup Address</Label>
                    <Input placeholder="Home address" />
                </div>
                 <div className="space-y-2">
                    <Label>Destination</Label>
                    <Input placeholder="Clinic, Community Center, etc." />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Special Requirements</Label>
                <Textarea placeholder="E.g., Walker assistance needed, slow walking, etc." />
            </div>
            <Button className="w-full bg-orange-600 hover:bg-orange-700">Request Senior Ride</Button>
        </div>
    )
}

function DisabilitySupport() {
    return (
        <div className="space-y-4">
             <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900">
                <h3 className="font-semibold text-blue-800 dark:text-blue-300 flex items-center gap-2">
                    <Accessibility className="w-5 h-5" /> Accessible Vehicles
                </h3>
                <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                    Wheelchair accessible vans and trained support staff.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Pickup</Label>
                    <Input placeholder="Enter location" />
                </div>
                 <div className="space-y-2">
                    <Label>Dropoff</Label>
                    <Input placeholder="Enter location" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Accessibility Needs</Label>
                <Textarea placeholder="Wheelchair lift required, service animal, etc." />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Find Accessible Vehicle</Button>
        </div>
    )
}

function ChildEscort() {
    return (
        <div className="space-y-4">
             <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg border border-pink-100 dark:border-pink-900">
                <h3 className="font-semibold text-pink-800 dark:text-pink-300 flex items-center gap-2">
                    <Shield className="w-5 h-5" /> Supervised Transport
                </h3>
                <p className="text-sm text-pink-700 dark:text-pink-400 mt-1">
                    Vetted guardians and real-time monitoring for unaccompanied minors.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Child's Name</Label>
                    <Input placeholder="Name" />
                </div>
                 <div className="space-y-2">
                    <Label>Age</Label>
                    <Input type="number" placeholder="Age" />
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Pickup Contact</Label>
                    <Input placeholder="Parent/Guardian Name & Phone" />
                </div>
                 <div className="space-y-2">
                    <Label>Dropoff Contact</Label>
                    <Input placeholder="Receiver Name & Phone" />
                </div>
            </div>
            <Button className="w-full bg-pink-600 hover:bg-pink-700">Schedule Child Escort</Button>
        </div>
    )
}

export function SpecialCareHub() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-800 to-rose-900 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Special Needs & Care</h1>
          <p className="text-xl text-red-100 max-w-2xl">
            Compassionate transport solutions for every family member.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-no-repeat bg-cover" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80)' }} />
      </div>

      <Tabs defaultValue="medical" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1">
          <TabsTrigger value="medical" className="py-3">Medical Transport</TabsTrigger>
          <TabsTrigger value="senior" className="py-3">Senior Transport</TabsTrigger>
          <TabsTrigger value="disability" className="py-3">Disability Support</TabsTrigger>
          <TabsTrigger value="child" className="py-3">Child Escort</TabsTrigger>
          <TabsTrigger value="pets" className="py-3">Pet Transport</TabsTrigger>
        </TabsList>

        <div className="mt-8">
            <TabsContent value="medical">
                {/* Reusing the existing Medical component */}
                <MedicalTransport />
            </TabsContent>
            
            <TabsContent value="senior">
                <Card>
                    <CardHeader>
                        <CardTitle>Senior Transport Service</CardTitle>
                        <CardDescription>Comfort-focused rides for elderly passengers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <SeniorTransport />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="disability">
                <Card>
                    <CardHeader>
                        <CardTitle>Disability Support Ride</CardTitle>
                        <CardDescription>Accessible vehicles & assistance.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DisabilitySupport />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="child">
                <Card>
                    <CardHeader>
                        <CardTitle>Child Escort Service</CardTitle>
                        <CardDescription>Safe, supervised transport for children.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChildEscort />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="pets">
                 {/* Reusing the existing Pet component */}
                <PetTransport />
            </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}