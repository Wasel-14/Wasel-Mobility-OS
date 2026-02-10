import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Navigation, Camera, Compass, MapPin, ArrowUp, Target, 
  Locate, Layers, Maximize2, Minimize2, Info, Settings,
  Zap, TrendingUp, AlertCircle, CheckCircle2, Radio,
  Home, Building2, Store, Fuel, ParkingCircle, Coffee
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { useLanguage } from '../../contexts/LanguageContext';

interface ARMarker {
  id: string;
  type: 'destination' | 'waypoint' | 'poi' | 'parking' | 'hazard';
  name: string;
  nameAr: string;
  distance: number;
  direction: number;
  icon: any;
  color: string;
}

interface NavigationStep {
  instruction: string;
  instructionAr: string;
  distance: string;
  direction: 'straight' | 'left' | 'right' | 'u-turn';
  icon: any;
}

export function ARNavigationPro() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [isARActive, setIsARActive] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [compassHeading, setCompassHeading] = useState(0);
  const [userSpeed, setUserSpeed] = useState(0);
  const [accuracy, setAccuracy] = useState(98);
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);

  // Simulate compass rotation
  useEffect(() => {
    if (isARActive) {
      const interval = setInterval(() => {
        setCompassHeading((prev) => (prev + 2) % 360);
        setUserSpeed(Math.random() * 60 + 20); // 20-80 km/h
        setAccuracy(95 + Math.random() * 5); // 95-100%
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isARActive]);

  const arMarkers: ARMarker[] = [
    {
      id: '1',
      type: 'destination',
      name: 'Mall of Arabia',
      nameAr: 'مول العرب',
      distance: 450,
      direction: 15,
      icon: Building2,
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: '2',
      type: 'waypoint',
      name: 'Turn Right',
      nameAr: 'انعطف يميناً',
      distance: 120,
      direction: 90,
      icon: ArrowUp,
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: '3',
      type: 'poi',
      name: 'Gas Station',
      nameAr: 'محطة وقود',
      distance: 250,
      direction: 45,
      icon: Fuel,
      color: 'from-orange-500 to-red-600'
    },
    {
      id: '4',
      type: 'parking',
      name: 'Parking Available',
      nameAr: 'موقف متاح',
      distance: 480,
      direction: 20,
      icon: ParkingCircle,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      id: '5',
      type: 'poi',
      name: 'Coffee Shop',
      nameAr: 'مقهى',
      distance: 180,
      direction: 60,
      icon: Coffee,
      color: 'from-amber-500 to-orange-600'
    },
    {
      id: '6',
      type: 'hazard',
      name: 'Road Work Ahead',
      nameAr: 'أعمال طرق',
      distance: 350,
      direction: 30,
      icon: AlertCircle,
      color: 'from-yellow-500 to-orange-600'
    }
  ];

  const navigationSteps: NavigationStep[] = [
    {
      instruction: 'Continue straight for 120m',
      instructionAr: 'استمر للأمام لمسافة 120 متر',
      distance: '120m',
      direction: 'straight',
      icon: ArrowUp
    },
    {
      instruction: 'Turn right onto King Fahd Road',
      instructionAr: 'انعطف يميناً إلى طريق الملك فهد',
      distance: '250m',
      direction: 'right',
      icon: ArrowUp
    },
    {
      instruction: 'Destination on your left',
      instructionAr: 'الوجهة على يسارك',
      distance: '450m',
      direction: 'left',
      icon: MapPin
    }
  ];

  const getMarkerPosition = (direction: number) => {
    const centerX = 50;
    const centerY = 50;
    const radius = 35;
    const angle = ((direction - 90) * Math.PI) / 180;
    
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl">
              <Navigation className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {isRTL ? 'الملاحة بالواقع المعزز' : 'AR Navigation Pro'}
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {isRTL 
              ? 'اتجاهات الواقع المعزز المتقدمة مع علامات ثلاثية الأبعاد والتعرف على المعالم'
              : 'Advanced augmented reality directions with 3D markers and landmark recognition'}
          </p>
          <div className="flex items-center justify-center gap-2">
            <Badge className="bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400">
              <Radio className="w-3 h-3 mr-1" />
              {isRTL ? 'متصل - دقة GPS 98%' : 'Connected - GPS 98%'}
            </Badge>
            <Badge className="bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-900/30 dark:text-blue-400">
              {isRTL ? 'كاميرا AR نشطة' : 'AR Camera Active'}
            </Badge>
          </div>
        </motion.div>

        {/* AR View / Control Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main AR View */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className={`overflow-hidden ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
                <CardContent className={`p-0 relative ${isFullscreen ? 'h-screen' : 'h-[600px]'}`}>
                  {/* AR Camera View (Simulated) */}
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
                    {/* Simulated camera background with grid */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
                        {Array.from({ length: 144 }).map((_, i) => (
                          <div key={i} className="border border-blue-500/20"></div>
                        ))}
                      </div>
                    </div>

                    {/* AR Overlay */}
                    {isARActive && (
                      <>
                        {/* Compass Rose */}
                        <motion.div
                          className="absolute top-6 left-1/2 transform -translate-x-1/2 w-32 h-32"
                          animate={{ rotate: -compassHeading }}
                        >
                          <div className="relative w-full h-full">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full backdrop-blur-md border-2 border-white/30"></div>
                            <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                              <div className="w-0 h-0 border-l-8 border-r-8 border-b-12 border-l-transparent border-r-transparent border-b-red-500"></div>
                            </div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-xs">
                              N
                            </div>
                          </div>
                        </motion.div>

                        {/* AR Markers */}
                        <div className="absolute inset-0">
                          {arMarkers.map((marker) => {
                            const pos = getMarkerPosition(marker.direction);
                            const isSelected = selectedMarker === marker.id;
                            
                            return (
                              <motion.div
                                key={marker.id}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: isSelected ? 1.2 : 1 }}
                                className="absolute cursor-pointer"
                                style={{
                                  left: `${pos.x}%`,
                                  top: `${pos.y}%`,
                                  transform: 'translate(-50%, -50%)'
                                }}
                                onClick={() => setSelectedMarker(isSelected ? null : marker.id)}
                              >
                                <div className="relative">
                                  {/* Marker Icon */}
                                  <div className={`p-3 bg-gradient-to-br ${marker.color} rounded-full shadow-2xl border-4 border-white/50 backdrop-blur-md`}>
                                    <marker.icon className="w-6 h-6 text-white" />
                                  </div>
                                  
                                  {/* Distance Badge */}
                                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                                    <Badge className="bg-black/80 text-white border-white/30 backdrop-blur-md">
                                      {marker.distance}m
                                    </Badge>
                                  </div>

                                  {/* Info Popup */}
                                  <AnimatePresence>
                                    {isSelected && (
                                      <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2"
                                      >
                                        <div className="bg-black/90 text-white p-3 rounded-lg shadow-2xl backdrop-blur-md border border-white/20 whitespace-nowrap">
                                          <p className="font-semibold">{isRTL ? marker.nameAr : marker.name}</p>
                                          <p className="text-xs text-gray-300">{marker.distance}m away</p>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>

                                  {/* Pulsing Ring */}
                                  <motion.div
                                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${marker.color} opacity-50`}
                                    animate={{
                                      scale: [1, 1.5, 1],
                                      opacity: [0.5, 0, 0.5]
                                    }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      ease: "easeInOut"
                                    }}
                                  />
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>

                        {/* Current Instruction Overlay */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute bottom-6 left-6 right-6"
                        >
                          <div className="bg-black/80 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-2xl">
                            <div className="flex items-center gap-4">
                              <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                                {(() => {
                                  const CurrentIcon = navigationSteps[0].icon;
                                  return <CurrentIcon className="w-8 h-8 text-white" />;
                                })()}
                              </div>
                              <div className="flex-1">
                                <p className="text-white font-bold text-lg">
                                  {isRTL ? navigationSteps[0].instructionAr : navigationSteps[0].instruction}
                                </p>
                                <p className="text-gray-300 text-sm">
                                  {isRTL ? 'ثم' : 'Then'} {navigationSteps[1].distance}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-white font-bold text-2xl">{navigationSteps[0].distance}</p>
                                <p className="text-gray-300 text-xs">{Math.round(userSpeed)} km/h</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>

                        {/* Speed & Accuracy HUD */}
                        <div className="absolute top-6 right-6 space-y-2">
                          <div className="bg-black/80 backdrop-blur-md rounded-lg px-4 py-2 border border-white/30">
                            <div className="flex items-center gap-2">
                              <Zap className="w-4 h-4 text-yellow-400" />
                              <span className="text-white font-bold">{Math.round(userSpeed)} km/h</span>
                            </div>
                          </div>
                          <div className="bg-black/80 backdrop-blur-md rounded-lg px-4 py-2 border border-white/30">
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4 text-green-400" />
                              <span className="text-white font-bold">{accuracy.toFixed(1)}%</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Camera not active state */}
                    {!isARActive && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <Camera className="w-20 h-20 text-gray-400 mx-auto" />
                          <div>
                            <h3 className="text-white font-semibold text-xl mb-2">
                              {isRTL ? 'كاميرا AR غير نشطة' : 'AR Camera Not Active'}
                            </h3>
                            <p className="text-gray-400">
                              {isRTL ? 'اضغط على "تفعيل AR" للبدء' : 'Press "Activate AR" to start'}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Control Buttons */}
                  <div className="absolute top-6 left-6 space-y-2">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="bg-black/80 backdrop-blur-md border-white/30"
                      onClick={() => setIsARActive(!isARActive)}
                    >
                      <Camera className={`w-5 h-5 ${isARActive ? 'text-green-400' : 'text-white'}`} />
                    </Button>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="bg-black/80 backdrop-blur-md border-white/30"
                      onClick={() => setIsFullscreen(!isFullscreen)}
                    >
                      {isFullscreen ? 
                        <Minimize2 className="w-5 h-5 text-white" /> : 
                        <Maximize2 className="w-5 h-5 text-white" />
                      }
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AR Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-600" />
                  {isRTL ? 'حالة AR' : 'AR Status'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'الكاميرا' : 'Camera'}</span>
                  <Badge className={isARActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                    {isARActive ? (isRTL ? 'نشط' : 'Active') : (isRTL ? 'غير نشط' : 'Inactive')}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'دقة GPS' : 'GPS Accuracy'}</span>
                  <span className="font-semibold text-green-600">{accuracy.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'السرعة' : 'Speed'}</span>
                  <span className="font-semibold">{Math.round(userSpeed)} km/h</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'الاتجاه' : 'Heading'}</span>
                  <span className="font-semibold">{Math.round(compassHeading)}°</span>
                </div>
                <Progress value={accuracy} className="h-2" />
              </CardContent>
            </Card>

            {/* Navigation Steps */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-purple-600" />
                  {isRTL ? 'خطوات الملاحة' : 'Navigation Steps'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {navigationSteps.map((step, index) => (
                  <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${index === 0 ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800' : 'bg-gray-50 dark:bg-gray-800'}`}>
                    <div className={`p-2 rounded-lg ${index === 0 ? 'bg-blue-600' : 'bg-gray-400'}`}>
                      <step.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">
                        {isRTL ? step.instructionAr : step.instruction}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.distance}</p>
                    </div>
                    {index === 0 && (
                      <Badge className="bg-blue-600 text-white">
                        {isRTL ? 'الحالي' : 'Current'}
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Nearby POIs */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-600" />
                  {isRTL ? 'نقاط الاهتمام القريبة' : 'Nearby POIs'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {arMarkers.filter(m => m.type === 'poi' || m.type === 'parking').slice(0, 4).map((marker) => (
                  <div key={marker.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer">
                    <div className={`p-2 bg-gradient-to-br ${marker.color} rounded-lg`}>
                      <marker.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{isRTL ? marker.nameAr : marker.name}</p>
                      <p className="text-xs text-muted-foreground">{marker.distance}m</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AR Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-600" />
                  {isRTL ? 'إعدادات AR' : 'AR Settings'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" variant="outline" size="sm">
                  {isRTL ? 'معايرة البوصلة' : 'Calibrate Compass'}
                </Button>
                <Button className="w-full" variant="outline" size="sm">
                  {isRTL ? 'إعدادات العلامات' : 'Marker Settings'}
                </Button>
                <Button className="w-full" variant="outline" size="sm">
                  {isRTL ? 'جودة الكاميرا' : 'Camera Quality'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { 
              icon: CheckCircle2, 
              title: '3D Markers', 
              titleAr: 'علامات ثلاثية الأبعاد',
              desc: 'Real-world overlay',
              descAr: 'طبقة على العالم الحقيقي'
            },
            { 
              icon: Building2, 
              title: 'Landmark Recognition', 
              titleAr: 'التعرف على المعالم',
              desc: 'AI-powered detection',
              descAr: 'كشف بالذكاء الاصطناعي'
            },
            { 
              icon: Compass, 
              title: 'Compass Navigation', 
              titleAr: 'ملاحة البوصلة',
              desc: '360° awareness',
              descAr: 'وعي 360 درجة'
            },
            { 
              icon: Target, 
              title: 'High Precision', 
              titleAr: 'دقة عالية',
              desc: '98% GPS accuracy',
              descAr: 'دقة GPS 98٪'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{isRTL ? feature.titleAr : feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{isRTL ? feature.descAr : feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}