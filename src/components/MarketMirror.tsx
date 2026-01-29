/**
 * Market Mirror Component
 * 
 * Shows real-time market insights to users based on Smart Route Intelligence
 */

import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  DollarSign, 
  AlertCircle,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import { smartRouteIntelligence } from '../services/smartRouteIntelligence';
import { useLanguage } from '../contexts/LanguageContext';

interface MarketMirrorProps {
  location?: { lat: number; lng: number };
  compact?: boolean;
}

export function MarketMirror({ location, compact = false }: MarketMirrorProps) {
  const { language } = useLanguage();
  const [marketData, setMarketData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMarketData();
    const interval = setInterval(loadMarketData, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [location]);

  const loadMarketData = async () => {
    try {
      const data = await smartRouteIntelligence.getMarketMirror(
        location || { lat: 25.2048, lng: 55.2708 } // Default to Dubai
      );
      setMarketData(data);
      setLoading(false);

      // Capture event
      await smartRouteIntelligence.captureEvent({
        type: 'user_action',
        source: 'market_mirror_view',
        data: { location },
        location
      });
    } catch (error) {
      console.error('Failed to load market data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card className="p-4 animate-pulse">
        <div className="h-20 bg-gray-200 rounded" />
      </Card>
    );
  }

  if (!marketData) return null;

  const isHotMarket = marketData.live_metrics.market_temperature === 'hot';
  const hasSavings = marketData.pricing_insights.savings_opportunity > 0;

  if (compact) {
    return (
      <Card className={`p-4 ${isHotMarket ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-200' : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-5 h-5 ${isHotMarket ? 'text-orange-600' : 'text-blue-600'}`} />
            <div>
              <div className="font-semibold text-sm">
                {isHotMarket 
                  ? (language === 'ar' ? 'طلب عالي' : 'High Demand')
                  : (language === 'ar' ? 'طلب منخفض' : 'Low Demand')
                }
              </div>
              <div className="text-xs text-muted-foreground">
                {language === 'ar' ? 'وقت انتظار متوقع' : 'Wait time'}: ~{marketData.timing_recommendations.wait_time_estimate} min
              </div>
            </div>
          </div>
          {hasSavings && (
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              {language === 'ar' ? 'وفر' : 'Save'} {marketData.pricing_insights.savings_opportunity} AED
            </Badge>
          )}
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Market Status */}
      <Card className={`p-6 ${
        isHotMarket 
          ? 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-200' 
          : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <TrendingUp className={isHotMarket ? 'text-orange-600' : 'text-blue-600'} />
            {language === 'ar' ? 'حالة السوق' : 'Market Status'}
          </h3>
          <Badge variant={isHotMarket ? 'destructive' : 'default'}>
            {isHotMarket 
              ? (language === 'ar' ? 'ساخن 🔥' : 'HOT 🔥')
              : (language === 'ar' ? 'بارد ❄️' : 'COLD ❄️')
            }
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-muted-foreground mb-1">
              {language === 'ar' ? 'كثافة العرض' : 'Supply Density'}
            </div>
            <div className="text-2xl font-bold">
              {(marketData.live_metrics.supply_density * 100).toFixed(0)}%
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">
              {language === 'ar' ? 'كثافة الطلب' : 'Demand Density'}
            </div>
            <div className="text-2xl font-bold">
              {(marketData.live_metrics.demand_density * 100).toFixed(0)}%
            </div>
          </div>
        </div>
      </Card>

      {/* Price Insights */}
      <Card className="p-6">
        <h3 className="font-semibold flex items-center gap-2 mb-4">
          <DollarSign className="text-green-600" />
          {language === 'ar' ? 'رؤى الأسعار' : 'Price Insights'}
        </h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {language === 'ar' ? 'السعر الحالي' : 'Current Price'}
            </span>
            <span className="text-xl font-bold">
              {marketData.pricing_insights.current_pricing} AED
            </span>
          </div>

          {hasSavings && (
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-green-700 font-medium">
                {language === 'ar' ? 'فرصة للتوفير' : 'Savings Opportunity'}
              </span>
              <span className="text-lg font-bold text-green-600">
                -{marketData.pricing_insights.savings_opportunity} AED
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm">
            {marketData.pricing_insights.price_trend === 'up' ? (
              <TrendingUp className="w-4 h-4 text-red-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-green-600" />
            )}
            <span className={marketData.pricing_insights.price_trend === 'up' ? 'text-red-600' : 'text-green-600'}>
              {language === 'ar' 
                ? (marketData.pricing_insights.price_trend === 'up' ? 'الأسعار في ارتفاع' : 'الأسعار في انخفاض')
                : (marketData.pricing_insights.price_trend === 'up' ? 'Prices trending up' : 'Prices trending down')
              }
            </span>
          </div>
        </div>
      </Card>

      {/* Smart Tips */}
      <Card className="p-6 bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
        <h3 className="font-semibold flex items-center gap-2 mb-4 text-amber-900">
          <Lightbulb className="text-amber-600" />
          {language === 'ar' ? 'نصائح ذكية' : 'Smart Tips'}
        </h3>

        <div className="space-y-2">
          {marketData.user_education.demand_based_tips.slice(0, 2).map((tip: string, i: number) => (
            <div key={i} className="flex items-start gap-2 text-sm text-amber-800">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{tip}</span>
            </div>
          ))}
          {marketData.user_education.timing_optimization_tips.slice(0, 1).map((tip: string, i: number) => (
            <div key={`time-${i}`} className="flex items-start gap-2 text-sm text-amber-800">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
