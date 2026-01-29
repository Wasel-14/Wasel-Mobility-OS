import { GraduationCap, Briefcase, School, BookOpen, Clock, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { SchoolTransport } from './SchoolTransport'; // Reuse existing
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

function UniversityShuttle() {
    return (
        <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>University / Campus</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select Campus" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="u1">University of Dubai</SelectItem>
                            <SelectItem value="u2">American University</SelectItem>
                            <SelectItem value="u3">Knowledge Park</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Pickup Area</Label>
                    <Input placeholder="Your location" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Schedule Type</Label>
                <Select defaultValue="semester">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="semester">Full Semester Pass</SelectItem>
                        <SelectItem value="monthly">Monthly Pass</SelectItem>
                        <SelectItem value="single">Single Ride</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Find Shuttle Route</Button>
        </div>
    )
}

function EmployeeTransport() {
    return (
        <div className="space-y-4">
            <div className="p-4 border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-900 rounded-lg">
                <h3 className="font-semibold text-blue-800 dark:text-blue-300">Corporate Commute Solutions</h3>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                    Reliable daily transport for your workforce. Reduce lateness and improve satisfaction.
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input placeholder="Company" />
                </div>
                <div className="space-y-2">
                    <Label>Number of Employees</Label>
                    <Input type="number" placeholder="Count" />
                </div>
            </div>
            <Button className="w-full bg-slate-800 text-white hover:bg-slate-700">Request Corporate Quote</Button>
        </div>
    )
}

function ExamDayTransport() {
    return (
        <div className="space-y-4">
            <div className="p-4 border border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-900 rounded-lg flex items-start gap-3">
                <Clock className="w-5 h-5 text-yellow-600 mt-1" />
                <div>
                    <h3 className="font-semibold text-yellow-800 dark:text-yellow-300">Guaranteed On-Time Arrival</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-400">
                        Priority dispatch and traffic monitoring to ensure you never miss an exam.
                    </p>
                </div>
            </div>
             <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Exam Center</Label>
                    <Input placeholder="Location" />
                </div>
                <div className="space-y-2">
                    <Label>Exam Date & Time</Label>
                    <div className="flex gap-2">
                        <Input type="date" />
                        <Input type="time" />
                    </div>
                </div>
            </div>
            <Button className="w-full bg-yellow-600 hover:bg-yellow-700">Book Priority Exam Ride</Button>
        </div>
    )
}

export function EducationCommute() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-yellow-500 to-amber-600 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Education & Work</h1>
          <p className="text-xl text-yellow-100 max-w-2xl">
            Smart commuting solutions for students and professionals.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-no-repeat bg-cover" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80)' }} />
      </div>

      <Tabs defaultValue="school" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1">
          <TabsTrigger value="school" className="py-3">School Commute</TabsTrigger>
          <TabsTrigger value="university" className="py-3">University Shuttle</TabsTrigger>
          <TabsTrigger value="employee" className="py-3">Employee Transport</TabsTrigger>
          <TabsTrigger value="exam" className="py-3">Exam-Day</TabsTrigger>
        </TabsList>

        <div className="mt-8">
            <TabsContent value="school">
                <SchoolTransport />
            </TabsContent>
            
            <TabsContent value="university">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><GraduationCap className="w-5 h-5 text-indigo-600" /> University Shuttle</CardTitle>
                        <CardDescription>Shared campus routes and student transport.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <UniversityShuttle />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="employee">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Briefcase className="w-5 h-5 text-slate-600" /> Employee Transport</CardTitle>
                        <CardDescription>Company staff commuting services.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <EmployeeTransport />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="exam">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BookOpen className="w-5 h-5 text-yellow-600" /> Exam-Day Transport</CardTitle>
                        <CardDescription>High-priority transport for critical academic days.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ExamDayTransport />
                    </CardContent>
                </Card>
            </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}