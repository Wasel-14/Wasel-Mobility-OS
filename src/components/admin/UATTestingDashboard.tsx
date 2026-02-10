import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Alert, AlertDescription } from '../ui/alert';
import { Progress } from '../ui/progress';
import { 
  CheckCircle2, XCircle, Clock, PlayCircle, Pause, 
  AlertCircle, FileText, Download, Send, User, Car,
  Smartphone, Globe, Shield, Zap, Bug, Database,
  ClipboardCheck, Award, Bell, TrendingUp
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface TestCase {
  id: string;
  category: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  name: string;
  duration: number; // in seconds
  description: string;
  preconditions: string[];
  steps: string[];
  expectedResults: string[];
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'PASSED' | 'FAILED' | 'SKIPPED';
  actualResults?: string;
  issues?: string[];
  tester?: string;
  startTime?: number;
  endTime?: number;
  device?: string;
}

interface TestCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  description: string;
}

export function UATTestingDashboard() {
  const { t, language } = useLanguage();
  const [testCases, setTestCases] = useState<TestCase[]>(getInitialTestCases());
  const [currentTest, setCurrentTest] = useState<TestCase | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [testerName, setTesterName] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const categories: TestCategory[] = [
    { id: 'rider', name: 'Rider Journey', icon: User, color: 'bg-blue-500', description: 'New rider signup & booking' },
    { id: 'driver', name: 'Driver Journey', icon: Car, color: 'bg-green-500', description: 'Driver onboarding & trips' },
    { id: 'student', name: 'Student Verification', icon: Award, color: 'bg-purple-500', description: 'Student discount system' },
    { id: 'loyalty', name: 'Loyalty Program', icon: TrendingUp, color: 'bg-yellow-500', description: 'Loyalty tiers & rewards' },
    { id: 'notifications', name: 'Push Campaigns', icon: Bell, color: 'bg-pink-500', description: 'Notification campaigns' },
    { id: 'admin', name: 'Admin Dashboard', icon: ClipboardCheck, color: 'bg-indigo-500', description: 'Launch control metrics' },
    { id: 'integration', name: 'Integration', icon: Database, color: 'bg-teal-500', description: 'End-to-end flows' },
    { id: 'bilingual', name: 'Bilingual', icon: Globe, color: 'bg-orange-500', description: 'English/Arabic testing' },
    { id: 'performance', name: 'Performance', icon: Zap, color: 'bg-red-500', description: 'Speed & load testing' },
    { id: 'security', name: 'Security', icon: Shield, color: 'bg-gray-500', description: 'Auth & payment security' },
    { id: 'edge', name: 'Edge Cases', icon: Bug, color: 'bg-rose-500', description: 'Error handling' },
  ];

  // Timer for test execution
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentTest?.status === 'IN_PROGRESS') {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentTest?.status]);

  const startTest = (testCase: TestCase) => {
    setCurrentTest({
      ...testCase,
      status: 'IN_PROGRESS',
      startTime: Date.now(),
      tester: testerName,
      device: deviceName,
    });
    setElapsedTime(0);
    setCurrentStep(0);
  };

  const completeTest = (passed: boolean, actualResults?: string, issues?: string[]) => {
    if (!currentTest) return;

    const updatedTest: TestCase = {
      ...currentTest,
      status: passed ? 'PASSED' : 'FAILED',
      endTime: Date.now(),
      actualResults,
      issues,
    };

    setTestCases((prev) =>
      prev.map((test) => (test.id === currentTest.id ? updatedTest : test))
    );

    setCurrentTest(null);
    setElapsedTime(0);
    setCurrentStep(0);
  };

  const skipTest = () => {
    if (!currentTest) return;
    
    const updatedTest: TestCase = {
      ...currentTest,
      status: 'SKIPPED',
    };

    setTestCases((prev) =>
      prev.map((test) => (test.id === currentTest.id ? updatedTest : test))
    );

    setCurrentTest(null);
    setElapsedTime(0);
  };

  const exportResults = () => {
    const results = {
      sessionDate: new Date().toISOString(),
      tester: testerName,
      device: deviceName,
      summary: getTestSummary(),
      testCases: testCases.map((test) => ({
        id: test.id,
        name: test.name,
        status: test.status,
        duration: test.endTime && test.startTime ? (test.endTime - test.startTime) / 1000 : 0,
        issues: test.issues,
        actualResults: test.actualResults,
      })),
    };

    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wassel-uat-results-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const getTestSummary = () => {
    const total = testCases.length;
    const passed = testCases.filter((t) => t.status === 'PASSED').length;
    const failed = testCases.filter((t) => t.status === 'FAILED').length;
    const skipped = testCases.filter((t) => t.status === 'SKIPPED').length;
    const notStarted = testCases.filter((t) => t.status === 'NOT_STARTED').length;
    const inProgress = testCases.filter((t) => t.status === 'IN_PROGRESS').length;

    const criticalPassed = testCases.filter(
      (t) => t.priority === 'CRITICAL' && t.status === 'PASSED'
    ).length;
    const criticalTotal = testCases.filter((t) => t.priority === 'CRITICAL').length;

    return {
      total,
      passed,
      failed,
      skipped,
      notStarted,
      inProgress,
      passRate: total > 0 ? Math.round((passed / total) * 100) : 0,
      criticalPassRate: criticalTotal > 0 ? Math.round((criticalPassed / criticalTotal) * 100) : 0,
    };
  };

  const filteredTests = activeCategory === 'all'
    ? testCases
    : testCases.filter((test) => test.category === activeCategory);

  const summary = getTestSummary();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'HIGH':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'MEDIUM':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'LOW':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PASSED':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'FAILED':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'IN_PROGRESS':
        return <Clock className="w-5 h-5 text-blue-500 animate-pulse" />;
      case 'SKIPPED':
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-300" />;
    }
  };

  const canLaunch = summary.criticalPassRate === 100 && summary.failed === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                <ClipboardCheck className="w-7 h-7 text-white" />
              </div>
              UAT Testing Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Pre-Launch Testing Session • February 2026</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={exportResults} variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export Results
            </Button>
            <Button 
              onClick={() => window.open('/components/admin/LaunchControlDashboard', '_blank')}
              className="gap-2 bg-teal-600 hover:bg-teal-700"
            >
              <Send className="w-4 h-4" />
              Launch Control
            </Button>
          </div>
        </div>

        {/* Tester Info */}
        {!testerName && (
          <Alert className="bg-yellow-50 border-yellow-200">
            <AlertCircle className="w-4 h-4 text-yellow-600" />
            <AlertDescription className="flex items-center gap-4">
              <span className="text-yellow-800">Enter tester info to begin:</span>
              <input
                type="text"
                placeholder="Tester Name"
                className="px-3 py-1 border rounded"
                value={testerName}
                onChange={(e) => setTesterName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Device (e.g., iPhone 14)"
                className="px-3 py-1 border rounded"
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
              />
            </AlertDescription>
          </Alert>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Overall Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {summary.passed}/{summary.total}
              </div>
              <Progress value={summary.passRate} className="mt-2 h-2" />
              <p className="text-sm text-gray-600 mt-1">{summary.passRate}% Complete</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 bg-red-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-red-700">Critical Tests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-900">
                {summary.criticalPassRate}%
              </div>
              <p className="text-sm text-red-700 mt-1">
                Must be 100% to launch
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Test Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-green-600">✓ Passed:</span>
                <span className="font-semibold">{summary.passed}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-red-600">✗ Failed:</span>
                <span className="font-semibold">{summary.failed}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">⊘ Skipped:</span>
                <span className="font-semibold">{summary.skipped}</span>
              </div>
            </CardContent>
          </Card>

          <Card className={`border-2 ${canLaunch ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
            <CardHeader className="pb-3">
              <CardTitle className={`text-sm font-medium ${canLaunch ? 'text-green-700' : 'text-gray-600'}`}>
                Launch Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${canLaunch ? 'text-green-900' : 'text-gray-900'}`}>
                {canLaunch ? '✅ GO' : '⏳ NOT READY'}
              </div>
              <p className={`text-sm mt-1 ${canLaunch ? 'text-green-700' : 'text-gray-600'}`}>
                {canLaunch ? 'Ready for production!' : 'Complete all critical tests'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Current Test Execution */}
        {currentTest && (
          <Card className="border-2 border-blue-500 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600 animate-pulse" />
                    Test In Progress: {currentTest.name}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    {currentTest.description}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-mono font-bold text-blue-600">
                    {formatTime(elapsedTime)}
                  </div>
                  <div className="text-sm text-gray-600">
                    Target: {formatTime(currentTest.duration)}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Preconditions */}
              <div className="mb-6">
                <h4 className="font-semibold mb-2 text-gray-700">✓ Preconditions:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {currentTest.preconditions.map((pre, idx) => (
                    <li key={idx}>{pre}</li>
                  ))}
                </ul>
              </div>

              {/* Steps */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-gray-700">📋 Test Steps:</h4>
                <div className="space-y-3">
                  {currentTest.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        idx === currentStep
                          ? 'border-blue-500 bg-blue-50'
                          : idx < currentStep
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          idx < currentStep
                            ? 'bg-green-500 text-white'
                            : idx === currentStep
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {idx < currentStep ? '✓' : idx + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{step}</p>
                          {idx < currentStep.steps.length && (
                            <p className="text-xs text-gray-600 mt-1">
                              Expected: {currentTest.expectedResults[idx]}
                            </p>
                          )}
                        </div>
                        {idx === currentStep && (
                          <Button
                            size="sm"
                            onClick={() => setCurrentStep(idx + 1)}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            Done
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Test Completion */}
              {currentStep >= currentTest.steps.length && (
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-700">Test Completion:</h4>
                  <textarea
                    className="w-full p-3 border rounded-lg text-sm"
                    rows={3}
                    placeholder="Enter actual results and any observations..."
                  />
                  <div className="flex gap-3">
                    <Button
                      onClick={() => completeTest(true)}
                      className="flex-1 bg-green-600 hover:bg-green-700 gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Mark as PASSED
                    </Button>
                    <Button
                      onClick={() => completeTest(false)}
                      variant="destructive"
                      className="flex-1 gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Mark as FAILED
                    </Button>
                    <Button onClick={skipTest} variant="outline">
                      Skip
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Test Categories */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid grid-cols-6 lg:grid-cols-12 gap-2 h-auto p-2 bg-white">
            <TabsTrigger value="all" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
              All Tests
            </TabsTrigger>
            {categories.map((cat) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className="data-[state=active]:bg-teal-500 data-[state=active]:text-white flex items-center gap-1"
              >
                <cat.icon className="w-3 h-3" />
                <span className="hidden md:inline">{cat.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={activeCategory} className="mt-4 space-y-3">
            {filteredTests.map((test) => (
              <Card
                key={test.id}
                className={`border-l-4 transition-all hover:shadow-md ${
                  test.status === 'PASSED'
                    ? 'border-l-green-500 bg-green-50'
                    : test.status === 'FAILED'
                    ? 'border-l-red-500 bg-red-50'
                    : test.status === 'IN_PROGRESS'
                    ? 'border-l-blue-500 bg-blue-50'
                    : 'border-l-gray-300'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(test.status)}
                        <h3 className="font-semibold text-gray-900">{test.name}</h3>
                        <Badge className={`${getPriorityColor(test.priority)} border`}>
                          {test.priority}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {formatTime(test.duration)} target
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{test.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>ID: {test.id}</span>
                        {test.tester && <span>Tester: {test.tester}</span>}
                        {test.device && <span>Device: {test.device}</span>}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {test.status === 'NOT_STARTED' && testerName && (
                        <Button
                          onClick={() => startTest(test)}
                          disabled={!!currentTest}
                          className="bg-blue-600 hover:bg-blue-700 gap-2"
                        >
                          <PlayCircle className="w-4 h-4" />
                          Start Test
                        </Button>
                      )}
                      {test.status === 'FAILED' && test.issues && (
                        <Alert className="mt-2 border-red-300 bg-red-50">
                          <AlertCircle className="w-4 h-4 text-red-600" />
                          <AlertDescription className="text-xs text-red-800">
                            <strong>Issues:</strong>
                            <ul className="list-disc list-inside mt-1">
                              {test.issues.map((issue, idx) => (
                                <li key={idx}>{issue}</li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function getInitialTestCases(): TestCase[] {
  return [
    // RIDER JOURNEY
    {
      id: 'UAT-R-001',
      category: 'rider',
      priority: 'CRITICAL',
      name: 'Optimized Rider Onboarding (<1 minute)',
      duration: 60,
      description: 'New rider signup with phone verification and welcome screen',
      preconditions: [
        'Clean app state (incognito mode)',
        'Jordan phone number available (+962 7X XXX XXXX)',
        'SMS service working'
      ],
      steps: [
        'Open app URL',
        'Click "Sign Up as Rider" or "Get Started"',
        'Enter Jordan phone number (+962 7X XXX XXXX)',
        'Click "Continue"',
        'Enter OTP code received via SMS',
        'Click "Verify & Continue"',
        'See welcome screen with "First Ride FREE!" banner',
        'Click "Book Your First Ride"'
      ],
      expectedResults: [
        'Phone input accepts Jordan format (+962)',
        'OTP sent within 10 seconds',
        'OTP verification succeeds',
        'Welcome screen shows 5 JOD free credit',
        'Promo code FIRST5FREE is auto-applied',
        'User redirected to booking screen',
        'Total time < 60 seconds'
      ],
      status: 'NOT_STARTED'
    },
    {
      id: 'UAT-R-002',
      category: 'rider',
      priority: 'CRITICAL',
      name: 'First Ride Booking',
      duration: 120,
      description: 'Complete first ride booking with discount',
      preconditions: [
        'Completed UAT-R-001 (logged in as new rider)',
        'GPS/location enabled'
      ],
      steps: [
        'Enter pickup location: "University of Jordan, Amman"',
        'Enter destination: "Rainbow Street, Amman"',
        'Select "Standard Ride"',
        'See price displayed (should show discount)',
        'Verify FIRST5FREE promo is applied',
        'Click "Confirm Booking"',
        'Wait for driver match',
        'See booking confirmation'
      ],
      expectedResults: [
        'Google Maps autocomplete works',
        'Price shown with 5 JOD discount',
        'Booking created successfully',
        'User receives confirmation notification'
      ],
      status: 'NOT_STARTED'
    },
    {
      id: 'UAT-R-003',
      category: 'rider',
      priority: 'CRITICAL',
      name: 'Complete Trip & NPS Survey',
      duration: 180,
      description: 'Trip completion triggers NPS survey',
      preconditions: [
        'Trip in progress or completed'
      ],
      steps: [
        'Complete trip (mark as completed)',
        'NPS survey appears automatically',
        'Select score: 9 (Promoter)',
        'Enter reason: "Great driver!"',
        'Click "Submit Feedback"',
        'See "Thank you" confirmation'
      ],
      expectedResults: [
        'NPS survey appears within 5 seconds of trip completion',
        'All scores 0-10 are clickable',
        'Feedback box accepts text',
        'Survey submits successfully',
        'Thank you screen shows',
        'Survey closes automatically after 2 seconds'
      ],
      status: 'NOT_STARTED'
    },

    // DRIVER JOURNEY
    {
      id: 'UAT-D-001',
      category: 'driver',
      priority: 'CRITICAL',
      name: 'Optimized Driver Onboarding (<2 minutes)',
      duration: 120,
      description: 'Driver signup with document upload',
      preconditions: [
        'Clean app state',
        'Jordan phone number available',
        '3 document files ready (license, registration, selfie)'
      ],
      steps: [
        'Open app URL',
        'Click "Drive with Wassel"',
        'See "2,000 JOD Guaranteed!" banner',
        'Enter Jordan phone number',
        'Enter OTP code',
        'See guarantee details screen',
        'Click "Continue to Documents"',
        'Upload driver license',
        'Upload vehicle registration',
        'Upload selfie photo',
        'Click "Submit for Review"',
        'See "Documents Submitted!" confirmation'
      ],
      expectedResults: [
        '"2,000 JOD Guaranteed" banner is prominent',
        'Phone + OTP flow works smoothly',
        'Guarantee details screen shows all benefits',
        'Document upload accepts images and PDFs',
        'All 3 documents upload successfully',
        'Confirmation screen shows next steps',
        'Total time < 2 minutes'
      ],
      status: 'NOT_STARTED'
    },
    {
      id: 'UAT-D-002',
      category: 'driver',
      priority: 'HIGH',
      name: 'Driver Document Approval',
      duration: 60,
      description: 'Admin approves driver documents',
      preconditions: [
        'Driver completed UAT-D-001',
        'Admin logged in'
      ],
      steps: [
        'Open admin dashboard',
        'Navigate to "Driver Verification" section',
        'Find pending driver',
        'Review uploaded documents',
        'Click "Approve"',
        'Confirm approval'
      ],
      expectedResults: [
        'Pending driver appears in list',
        'All 3 documents are viewable',
        'Approval button is enabled',
        'Driver status changes to "Approved"',
        'Driver receives approval notification'
      ],
      status: 'NOT_STARTED'
    },
    {
      id: 'UAT-D-003',
      category: 'driver',
      priority: 'CRITICAL',
      name: 'Driver Go Online & Accept Trip',
      duration: 180,
      description: 'Driver goes online and completes trip',
      preconditions: [
        'Driver approved',
        'Driver app logged in'
      ],
      steps: [
        'Open driver dashboard',
        'See "Go Online" button',
        'Click "Go Online"',
        'See "You\'re Online" status',
        'Receive trip request',
        'See trip details',
        'Click "Accept"',
        'Start trip',
        'Complete trip',
        'See earnings updated'
      ],
      expectedResults: [
        '"Go Online" button works',
        'Online status shows',
        'Trip request appears',
        'Trip details are correct',
        'Accept button works',
        'Trip completes successfully',
        'Earnings updated in real-time',
        'Earnings guarantee tracker updates'
      ],
      status: 'NOT_STARTED'
    },

    // STUDENT VERIFICATION
    {
      id: 'UAT-S-001',
      category: 'student',
      priority: 'HIGH',
      name: 'Student Verification via Email',
      duration: 120,
      description: 'Verify student status with .edu email',
      preconditions: [
        'User logged in',
        'Access to .edu email address'
      ],
      steps: [
        'Navigate to Settings → Student Verification',
        'Select ".edu Email" method',
        'Enter university email: test@ju.edu.jo',
        'Click "Send Verification Code"',
        'Check email inbox',
        'Enter 6-digit code',
        'Click "Verify Code"',
        'See "Student Status Verified!" screen'
      ],
      expectedResults: [
        'Email input validates .edu format',
        'Verification code sent within 10 seconds',
        'Code arrives in email',
        'Code verification succeeds',
        '"20% OFF" badge appears',
        'Profile shows student_verified: true'
      ],
      status: 'NOT_STARTED'
    },
    {
      id: 'UAT-S-003',
      category: 'student',
      priority: 'CRITICAL',
      name: 'Student Discount Applied at Booking',
      duration: 120,
      description: 'Automatic 20% student discount',
      preconditions: [
        'Student verification complete'
      ],
      steps: [
        'Create new booking',
        'Enter pickup and destination',
        'See price calculation',
        'Verify 20% discount is applied automatically',
        'See "Student Discount: -X JOD" line item',
        'Complete booking',
        'Check final price'
      ],
      expectedResults: [
        'Original price displayed',
        '20% discount line item shown',
        'Final price = original - 20%',
        'Discount applies automatically',
        'Receipt shows student discount'
      ],
      status: 'NOT_STARTED'
    },

    // LOYALTY PROGRAM
    {
      id: 'UAT-L-001',
      category: 'loyalty',
      priority: 'MEDIUM',
      name: 'Loyalty Tier Progression',
      duration: 300,
      description: 'Test tier upgrades from None → Bronze → Silver → Gold',
      preconditions: [
        'User logged in with 0 trips'
      ],
      steps: [
        'Navigate to Settings → Loyalty Program',
        'See current tier: "None"',
        'Complete 5 trips (use trip injection)',
        'Check tier: Should upgrade to "Bronze"',
        'See "Upgraded to Bronze!" notification',
        'Complete 5 more trips (total 10)',
        'Check tier: Should upgrade to "Silver"',
        'Complete 10 more trips (total 20)',
        'Check tier: Should upgrade to "Gold"'
      ],
      expectedResults: [
        'Tier shows "None" at 0 trips',
        'Tier upgrades to "Bronze" at 5 trips',
        'Tier upgrades to "Silver" at 10 trips',
        'Tier upgrades to "Gold" at 20 trips',
        'Upgrade notification appears each time',
        'Discount percentages update (5%, 10%, 15%)'
      ],
      status: 'NOT_STARTED'
    },
    {
      id: 'UAT-L-002',
      category: 'loyalty',
      priority: 'CRITICAL',
      name: 'Loyalty Discount Applied',
      duration: 120,
      description: 'Bronze tier 5% discount applies',
      preconditions: [
        'User has Bronze tier (5+ trips)'
      ],
      steps: [
        'Create new booking',
        'Enter pickup and destination',
        'See price: 10 JOD (example)',
        'Verify Bronze discount (5%) applied: -0.50 JOD',
        'Final price should be 9.50 JOD',
        'Complete booking',
        'Check receipt'
      ],
      expectedResults: [
        'Original price: 10 JOD',
        'Bronze discount (5%): -0.50 JOD',
        'Final price: 9.50 JOD',
        'Discount line item shown',
        'Loyalty savings tracker updated'
      ],
      status: 'NOT_STARTED'
    },

    // NOTIFICATIONS
    {
      id: 'UAT-N-001',
      category: 'notifications',
      priority: 'HIGH',
      name: 'Admin Create Campaign',
      duration: 180,
      description: 'Create push notification campaign',
      preconditions: [
        'Admin logged in',
        'Access to Notification Campaign Manager'
      ],
      steps: [
        'Open admin dashboard',
        'Navigate to "Notification Campaigns"',
        'Click "New Campaign"',
        'Enter campaign name: "Test - New Rider Welcome"',
        'Select audience: "New Riders (Day 0)"',
        'Enter title: "Welcome to Wassel! 🎉"',
        'Enter message: "Your first ride is FREE"',
        'Select schedule: "Send Immediately"',
        'Click "Create Campaign"',
        'See campaign in list'
      ],
      expectedResults: [
        'Campaign creation form loads',
        'All audience options available',
        'Title limited to 50 characters',
        'Message limited to 200 characters',
        'Campaign saves successfully',
        'Campaign appears in list'
      ],
      status: 'NOT_STARTED'
    },

    // ADMIN DASHBOARD
    {
      id: 'UAT-A-001',
      category: 'admin',
      priority: 'CRITICAL',
      name: 'Launch Metrics Display',
      duration: 180,
      description: 'All launch metrics display correctly',
      preconditions: [
        'Admin logged in',
        'Test data exists'
      ],
      steps: [
        'Open admin dashboard',
        'Navigate to "Launch Control Dashboard"',
        'Verify metric cards: Riders, Drivers, Trips, GMV, Repeat Rate, NPS',
        'Check "Today\'s Activity" section',
        'Verify charts render',
        'Check "Trends" section'
      ],
      expectedResults: [
        'All 6 primary metric cards display',
        'Numbers match database counts',
        'Today\'s activity shows correct data',
        'Charts render without errors',
        'Trends show growth rates',
        'NPS score calculated correctly'
      ],
      status: 'NOT_STARTED'
    },

    // INTEGRATION
    {
      id: 'UAT-I-001',
      category: 'integration',
      priority: 'CRITICAL',
      name: 'End-to-End Trip Flow',
      duration: 600,
      description: 'Complete trip from booking to payment',
      preconditions: [
        '2 devices: rider + driver'
      ],
      steps: [
        'Rider: Create booking',
        'System: Match with driver',
        'Driver: Accept trip',
        'Rider: See driver details',
        'Driver: Start navigation',
        'Driver: Arrive and start trip',
        'Rider: See live tracking',
        'Driver: Complete trip',
        'Rider: Complete NPS survey',
        'Rider: Rate driver',
        'System: Process payment'
      ],
      expectedResults: [
        'Every step works without errors',
        'Real-time updates work',
        'Notifications sent at each step',
        'Live tracking accurate',
        'Payment processes successfully',
        'Trip saved in database'
      ],
      status: 'NOT_STARTED'
    },

    // BILINGUAL
    {
      id: 'UAT-B-001',
      category: 'bilingual',
      priority: 'HIGH',
      name: 'Arabic Language Switch',
      duration: 300,
      description: 'Switch to Arabic and verify RTL',
      preconditions: [
        'App open in English'
      ],
      steps: [
        'Click language switcher',
        'Select "العربية"',
        'Verify text changes to Arabic',
        'Verify RTL layout',
        'Navigate through screens',
        'Switch back to English'
      ],
      expectedResults: [
        'Language switches instantly',
        'All text translates correctly',
        'RTL layout applied',
        'UI elements mirror correctly',
        'No text overflow',
        'Navigation works in both languages'
      ],
      status: 'NOT_STARTED'
    },

    // PERFORMANCE
    {
      id: 'UAT-P-001',
      category: 'performance',
      priority: 'HIGH',
      name: 'Page Load Speed (3G)',
      duration: 300,
      description: 'Test load times on slow network',
      preconditions: [
        'Browser set to 3G speed',
        'Cache cleared'
      ],
      steps: [
        'Clear browser cache',
        'Throttle to 3G network',
        'Load app URL',
        'Measure time to interactive',
        'Navigate to different pages',
        'Measure each page load time'
      ],
      expectedResults: [
        'Initial load < 3 seconds',
        'Time to interactive < 5 seconds',
        'Subsequent pages < 1 second',
        'No blank/loading screens'
      ],
      status: 'NOT_STARTED'
    },

    // SECURITY
    {
      id: 'UAT-SEC-001',
      category: 'security',
      priority: 'CRITICAL',
      name: 'Authentication Security',
      duration: 300,
      description: 'Test auth protections',
      preconditions: [
        'Logged out state'
      ],
      steps: [
        'Attempt to access protected routes without login',
        'Try to access another user\'s data',
        'Attempt SQL injection',
        'Try XSS attacks',
        'Test session timeout',
        'Verify logout clears session'
      ],
      expectedResults: [
        'Redirected to login',
        'Cannot access other user data',
        'Input sanitization works',
        'XSS protection works',
        'Session expires after timeout',
        'Logout clears all data'
      ],
      status: 'NOT_STARTED'
    },

    // EDGE CASES
    {
      id: 'UAT-E-001',
      category: 'edge',
      priority: 'HIGH',
      name: 'Network Interruption',
      duration: 300,
      description: 'Handle offline gracefully',
      preconditions: [
        'Active session'
      ],
      steps: [
        'Start creating a booking',
        'Turn off network mid-process',
        'Observe error handling',
        'Turn network back on',
        'Verify recovery'
      ],
      expectedResults: [
        'Error message displayed',
        '"No internet" notification',
        'App doesn\'t crash',
        'Graceful recovery',
        'Data not lost'
      ],
      status: 'NOT_STARTED'
    }
  ];
}
