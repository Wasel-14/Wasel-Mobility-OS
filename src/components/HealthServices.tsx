import { Stethoscope, Pill, TestTube, Activity, HeartPulse, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MedicalTransport } from './MedicalTransport'; // Reuse core logic
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';

function PharmacyPickup() {
    return (
        <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Pharmacy Name/Location</Label>
                    <Input placeholder="E.g., Life Pharmacy, Marina" />
                </div>
                <div className="space-y-2">
                    <Label>Delivery Address</Label>
                    <Input placeholder="Home Address" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Prescription / Order Reference</Label>
                <Input placeholder="Order # or Upload Prescription" />
            </div>
            <Button className="w-full bg-teal-600 hover:bg-teal-700">Request Medicine Delivery</Button>
        </div>
    )
}

function LabSampleDelivery() {
    return (
        <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900 flex items-start gap-3">
                <TestTube className="w-5 h-5 text-red-600 mt-1" />
                <div>
                    <h3 className="font-semibold text-red-800 dark:text-red-300">Biohazard Safe Transport</h3>
                    <p className="text-sm text-red-700 dark:text-red-400">
                        Certified couriers for secure medical sample transport between clinics and labs.
                    </p>
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Pickup Clinic</Label>
                    <Input placeholder="Clinic Name" />
                </div>
                <div className="space-y-2">
                    <Label>Destination Lab</Label>
                    <Input placeholder="Lab Name" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Sample Type & Handling Instructions</Label>
                <Textarea placeholder="E.g., Blood samples, keep cool, fragile" />
            </div>
            <Button className="w-full bg-red-600 hover:bg-red-700">Book Sample Transport</Button>
        </div>
    )
}

function DialysisTransport() {
    return (
        <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-800 dark:text-blue-300">Recurring Treatment Plans</h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                    Set up a recurring schedule for dialysis visits with the same trusted driver.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Treatment Center</Label>
                    <Input placeholder="Hospital/Center Name" />
                </div>
                <div className="space-y-2">
                    <Label>Frequency</Label>
                    <div className="flex gap-2">
                         <Button variant="outline" className="flex-1">Mon</Button>
                         <Button variant="outline" className="flex-1">Wed</Button>
                         <Button variant="outline" className="flex-1">Fri</Button>
                    </div>
                </div>
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Setup Recurring Transport</Button>
        </div>
    )
}

export function HealthServices() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-600 to-rose-700 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Health & Emergency</h1>
          <p className="text-xl text-red-100 max-w-2xl">
            Non-critical medical transport and logistics support.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-no-repeat bg-cover" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80)' }} />
      </div>

      <Tabs defaultValue="transport" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1">
          <TabsTrigger value="transport" className="py-3">Medical Transport</TabsTrigger>
          <TabsTrigger value="pharmacy" className="py-3">Pharmacy Pickup</TabsTrigger>
          <TabsTrigger value="lab" className="py-3">Lab Samples</TabsTrigger>
          <TabsTrigger value="dialysis" className="py-3">Dialysis</TabsTrigger>
        </TabsList>

        <div className="mt-8">
            <TabsContent value="transport">
                <MedicalTransport />
            </TabsContent>
            
            <TabsContent value="pharmacy">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Pill className="w-5 h-5 text-teal-600" /> Pharmacy Pickup</CardTitle>
                        <CardDescription>Medicine delivery directly to your home.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PharmacyPickup />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="lab">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><TestTube className="w-5 h-5 text-red-600" /> Lab Sample Delivery</CardTitle>
                        <CardDescription>Secure medical sample transport.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <LabSampleDelivery />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="dialysis">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Activity className="w-5 h-5 text-blue-600" /> Dialysis Transport</CardTitle>
                        <CardDescription>Recurring trips for ongoing medical treatments.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DialysisTransport />
                    </CardContent>
                </Card>
            </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}