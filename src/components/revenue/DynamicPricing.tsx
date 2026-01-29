import { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { TrendingUp, TrendingDown, Clock, Users, MapPin, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PriceFactors {
  demand: number; // 0-100
  supply: number; // 0-100
  weather: 'good' | 'rain' | 'storm';
  timeOfDay: 'off-peak' | 'peak' | 'super-peak';
  events: string[];
  trafficLevel: 'low' | 'medium' | 'high' | 'severe';
}

export function DynamicPricing() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  
  const [priceFactors, setPriceFactors] = useState<PriceFactors>({
    demand: 75,
    supply: 45,
    weather: 'good',
    timeOfDay: 'peak',
    events: ['Football Match - King Fahd Stadium'],
    trafficLevel: 'high',
  });

  const [surgeMultiplier, setSurgeMultiplier] = useState(1.5);
  const [baseFare, setBaseFare] = useState(25);

  // Calculate dynamic surge multiplier based on factors
  useEffect(() => {
    let multiplier = 1.0;
    
    // Demand vs Supply ratio
    const demandSupplyRatio = priceFactors.demand / Math.max(priceFactors.supply, 1);
    if (demandSupplyRatio > 2) multiplier += 0.8;
    else if (demandSupplyRatio > 1.5) multiplier += 0.5;
    else if (demandSupplyRatio > 1.2) multiplier += 0.3;
    
    // Weather conditions
    if (priceFactors.weather === 'rain') multiplier += 0.3;
    if (priceFactors.weather === 'storm') multiplier += 0.6;
    
    // Time of day
    if (priceFactors.timeOfDay === 'peak') multiplier += 0.2;
    if (priceFactors.timeOfDay === 'super-peak') multiplier += 0.5;
    
    // Events
    if (priceFactors.events.length > 0) multiplier += 0.2 * priceFactors.events.length;
    
    // Traffic
    if (priceFactors.trafficLevel === 'high') multiplier += 0.2;
    if (priceFactors.trafficLevel === 'severe') multiplier += 0.4;
    
    // Cap the multiplier
    multiplier = Math.min(multiplier, 3.0);
    setSurgeMultiplier(Number(multiplier.toFixed(1)));
  }, [priceFactors]);

  const finalPrice = Math.round(baseFare * surgeMultiplier);

  const getSurgeColor = (multiplier: number) => {
    if (multiplier >= 2.5) return 'from-red-500 to-orange-500';
    if (multiplier >= 2.0) return 'from-orange-500 to-amber-500';
    if (multiplier >= 1.5) return 'from-amber-500 to-yellow-500';
    if (multiplier >= 1.2) return 'from-yellow-500 to-lime-500';
    return 'from-green-500 to-emerald-500';
  };

  const factors = [
    {
      icon: Users,
      label: { en: 'Demand', ar: 'الطلب' },
      value: priceFactors.demand,
      description: { 
        en: `${priceFactors.demand}% current demand`, 
        ar: `${priceFactors.demand}% الطلب الحالي` 
      },
      impact: priceFactors.demand > 70 ? 'high' : priceFactors.demand > 50 ? 'medium' : 'low',
    },
    {
      icon: MapPin,
      label: { en: 'Supply', ar: 'العرض' },
      value: priceFactors.supply,
      description: { 
        en: `${priceFactors.supply}% drivers available`, 
        ar: `${priceFactors.supply}% السائقون المتاحون` 
      },
      impact: priceFactors.supply < 50 ? 'high' : priceFactors.supply < 70 ? 'medium' : 'low',
    },
    {
      icon: Clock,
      label: { en: 'Time', ar: 'الوقت' },
      value: priceFactors.timeOfDay === 'super-peak' ? 90 : priceFactors.timeOfDay === 'peak' ? 70 : 40,
      description: { 
        en: `${priceFactors.timeOfDay} hours`, 
        ar: `ساعات ${priceFactors.timeOfDay === 'super-peak' ? 'الذروة القصوى' : priceFactors.timeOfDay === 'peak' ? 'الذروة' : 'خارج الذروة'}` 
      },
      impact: priceFactors.timeOfDay === 'super-peak' ? 'high' : priceFactors.timeOfDay === 'peak' ? 'medium' : 'low',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {isRTL ? 'التسعير الديناميكي' : 'Dynamic Pricing'}
          </h1>
          <p className="text-muted-foreground">
            {isRTL 
              ? 'الأسعار في الوقت الفعلي بناءً على الطلب والعرض والظروف' 
              : 'Real-time pricing based on demand, supply, and conditions'}
          </p>
        </motion.div>

        {/* Current Surge Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-2 border-primary/50 shadow-xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Zap className="w-6 h-6 text-amber-500" />
                    {isRTL ? 'معامل الزيادة الحالي' : 'Current Surge Multiplier'}
                  </CardTitle>
                  <CardDescription>
                    {isRTL ? 'التسعير المباشر لمنطقتك' : 'Live pricing for your area'}
                  </CardDescription>
                </div>
                <Badge 
                  variant={surgeMultiplier > 2 ? 'destructive' : surgeMultiplier > 1.5 ? 'default' : 'secondary'}
                  className="text-lg px-4 py-2"
                >
                  {surgeMultiplier}x
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price Visualization */}
                <div className="space-y-4">
                  <div className={`h-32 rounded-xl bg-gradient-to-br ${getSurgeColor(surgeMultiplier)} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="relative z-10 text-white text-center">
                      <div className="text-sm font-medium mb-1">
                        {isRTL ? 'السعر الحالي' : 'Current Price'}
                      </div>
                      <div className="text-5xl font-bold">
                        {isRTL ? `${finalPrice} ر.س` : `$${finalPrice}`}
                      </div>
                      <div className="text-xs mt-1 opacity-90">
                        {isRTL ? `السعر الأساسي: ${baseFare} ر.س` : `Base fare: $${baseFare}`}
                      </div>
                    </div>
                  </div>

                  {/* Surge Alert */}
                  {surgeMultiplier >= 2.0 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-amber-500/10 border border-amber-500/50 rounded-lg p-3"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="font-semibold text-amber-600 dark:text-amber-500 mb-1">
                            {isRTL ? 'أسعار مرتفعة' : 'High Demand'}
                          </div>
                          <div className="text-muted-foreground">
                            {isRTL 
                              ? 'الطلب مرتفع جداً. يمكنك الانتظار للحصول على أسعار أفضل.' 
                              : 'Demand is very high. You may wait for better pricing.'}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Price Factors */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground">
                    {isRTL ? 'العوامل المؤثرة' : 'Price Factors'}
                  </h3>
                  {factors.map((factor, idx) => {
                    const Icon = factor.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + idx * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                          factor.impact === 'high' ? 'from-red-400 to-orange-400' :
                          factor.impact === 'medium' ? 'from-amber-400 to-yellow-400' :
                          'from-green-400 to-emerald-400'
                        } flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">
                              {isRTL ? factor.label.ar : factor.label.en}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {factor.impact === 'high' 
                                ? (isRTL ? 'عالي' : 'High')
                                : factor.impact === 'medium' 
                                ? (isRTL ? 'متوسط' : 'Medium')
                                : (isRTL ? 'منخفض' : 'Low')}
                            </Badge>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${factor.value}%` }}
                              transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                              className={`h-2 rounded-full bg-gradient-to-r ${
                                factor.impact === 'high' ? 'from-red-500 to-orange-500' :
                                factor.impact === 'medium' ? 'from-amber-500 to-yellow-500' :
                                'from-green-500 to-emerald-500'
                              }`}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {isRTL ? factor.description.ar : factor.description.en}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Events & Conditions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                {isRTL ? 'الفعاليات النشطة' : 'Active Events'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {priceFactors.events.length > 0 ? (
                  priceFactors.events.map((event, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-amber-500" />
                      <span>{event}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'لا توجد فعاليات نشطة' : 'No active events'}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                {isRTL ? 'حالة الطقس' : 'Weather Conditions'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {priceFactors.weather === 'good' && <TrendingDown className="w-5 h-5 text-green-500" />}
                {priceFactors.weather === 'rain' && <TrendingUp className="w-5 h-5 text-amber-500" />}
                {priceFactors.weather === 'storm' && <TrendingUp className="w-5 h-5 text-red-500" />}
                <span className="capitalize">{priceFactors.weather}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                {isRTL ? 'حالة المرور' : 'Traffic Status'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Badge variant={
                  priceFactors.trafficLevel === 'severe' ? 'destructive' :
                  priceFactors.trafficLevel === 'high' ? 'default' :
                  priceFactors.trafficLevel === 'medium' ? 'secondary' : 'outline'
                }>
                  {priceFactors.trafficLevel}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Historical Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {isRTL ? 'الاتجاهات التاريخية' : 'Historical Trends'}
              </CardTitle>
              <CardDescription>
                {isRTL ? 'متوسط معاملات الزيادة خلال الـ 24 ساعة الماضية' : 'Average surge multipliers over the past 24 hours'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-40 flex items-end gap-2">
                {[1.2, 1.4, 1.1, 1.0, 1.3, 1.8, 2.1, 2.5, 2.2, 1.9, 1.5, 1.3, 1.2, 1.0, 1.1, 1.4, 1.7, 2.0, 2.3, 2.6, 2.4, 2.0, 1.7, 1.5].map((value, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${(value / 3) * 100}%` }}
                    transition={{ delay: 0.5 + idx * 0.02 }}
                    className={`flex-1 rounded-t ${
                      value >= 2.5 ? 'bg-red-500' :
                      value >= 2.0 ? 'bg-orange-500' :
                      value >= 1.5 ? 'bg-amber-500' :
                      value >= 1.2 ? 'bg-yellow-500' :
                      'bg-green-500'
                    } min-w-[8px]`}
                    title={`${value}x`}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>{isRTL ? '24 ساعة مضت' : '24h ago'}</span>
                <span>{isRTL ? 'الآن' : 'Now'}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
