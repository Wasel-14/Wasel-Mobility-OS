/**
 * Smart Route Intelligence Dashboard
 * 
 * Visualizes autonomous AI decision-making and system health
 */

import { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Brain,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Zap,
  Target,
  BarChart3,
  Clock,
  DollarSign,
  Users,
  MapPin,
  Shield,
  RefreshCw
} from 'lucide-react';
import { smartRouteIntelligence, AutonomousDecision, SmartRouteEvent } from '../../services/smartRouteIntelligence';
import { useLanguage } from '../../contexts/LanguageContext';
import { toast } from 'sonner@2.0.3';

export function SmartRouteIntelligenceDashboard() {
  const { language } = useLanguage();
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [recentDecisions, setRecentDecisions] = useState<AutonomousDecision[]>([]);
  const [recentEvents, setRecentEvents] = useState<SmartRouteEvent[]>([]);
  const [marketMirror, setMarketMirror] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const [health, mirror] = await Promise.all([
        smartRouteIntelligence.performHealthCheck(),
        smartRouteIntelligence.getMarketMirror({ lat: 25.2048, lng: 55.2708 })
      ]);

      setHealthStatus(health);
      setMarketMirror(mirror);
      setRecentDecisions(smartRouteIntelligence.getRecentDecisions(10));
      setRecentEvents(smartRouteIntelligence.getEventBuffer());
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      toast.error('Failed to load intelligence data');
    }
  };

  const handleManualDecision = async (type: AutonomousDecision['type']) => {
    try {
      const decision = await smartRouteIntelligence.makeAutonomousDecision(type, {});
      toast.success(`Decision made: ${decision.type} (Confidence: ${(decision.confidence * 100).toFixed(0)}%)`);
      setRecentDecisions([decision, ...recentDecisions].slice(0, 10));
    } catch (error) {
      toast.error('Failed to make decision');
    }
  };

  const getHealthColor = (status: string) => {
    if (status === 'healthy') return 'text-green-600 bg-green-50 border-green-200';
    if (status === 'degraded') return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getDecisionIcon = (type: AutonomousDecision['type']) => {
    switch (type) {
      case 'demand_prediction': return TrendingUp;
      case 'dynamic_pricing': return DollarSign;
      case 'smart_matching': return Users;
      case 'fraud_detection': return Shield;
      case 'route_optimization': return MapPin;
      default: return Target;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Brain className="w-8 h-8 text-primary" />
            {language === 'ar' ? 'لوحة الذكاء الذاتي' : 'Smart Route Intelligence'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' 
              ? 'نظام التعلم الآلي الذاتي للقيادة والتحسين'
              : 'Autonomous ML-driven decision making & optimization'}
          </p>
        </div>
        <Button onClick={loadDashboardData} size="sm" variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          {language === 'ar' ? 'تحديث' : 'Refresh'}
        </Button>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className={`p-6 ${getHealthColor(healthStatus?.overall_health)}`}>
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8" />
            <CheckCircle className="w-6 h-6" />
          </div>
          <div className="text-2xl font-bold mb-1">
            {healthStatus?.overall_health?.toUpperCase()}
          </div>
          <p className="text-sm opacity-80">
            {language === 'ar' ? 'الحالة العامة' : 'Overall Health'}
          </p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <Badge variant="secondary">{healthStatus?.ml_health?.model_accuracy}%</Badge>
          </div>
          <div className="text-2xl font-bold mb-1 text-blue-900">
            {(healthStatus?.ml_health?.model_accuracy * 100).toFixed(0)}%
          </div>
          <p className="text-sm text-blue-700">
            {language === 'ar' ? 'دقة النموذج' : 'ML Model Accuracy'}
          </p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-white border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-8 h-8 text-purple-600" />
            <Badge variant="secondary">{healthStatus?.autonomy_health?.autonomous_coverage * 100}%</Badge>
          </div>
          <div className="text-2xl font-bold mb-1 text-purple-900">
            {(healthStatus?.autonomy_health?.autonomous_coverage * 100).toFixed(0)}%
          </div>
          <p className="text-sm text-purple-700">
            {language === 'ar' ? 'التغطية الذاتية' : 'Autonomy Coverage'}
          </p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-green-200">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-8 h-8 text-green-600" />
            <Badge variant="secondary">{recentDecisions.length}</Badge>
          </div>
          <div className="text-2xl font-bold mb-1 text-green-900">
            {recentDecisions.filter(d => d.executed).length}/{recentDecisions.length}
          </div>
          <p className="text-sm text-green-700">
            {language === 'ar' ? 'القرارات المنفذة' : 'Decisions Executed'}
          </p>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="decisions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="decisions">
            {language === 'ar' ? 'القرارات' : 'Decisions'}
          </TabsTrigger>
          <TabsTrigger value="market">
            {language === 'ar' ? 'مرآة السوق' : 'Market Mirror'}
          </TabsTrigger>
          <TabsTrigger value="events">
            {language === 'ar' ? 'الأحداث' : 'Events'}
          </TabsTrigger>
          <TabsTrigger value="health">
            {language === 'ar' ? 'الصحة' : 'Health'}
          </TabsTrigger>
        </TabsList>

        {/* Autonomous Decisions */}
        <TabsContent value="decisions" className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              {language === 'ar' ? 'القرارات الذاتية' : 'Autonomous Decisions'}
            </h2>
            <div className="flex gap-2">
              <Button 
                onClick={() => handleManualDecision('demand_prediction')} 
                size="sm" 
                variant="outline"
              >
                <TrendingUp className="w-4 h-4 mr-1" />
                Predict Demand
              </Button>
              <Button 
                onClick={() => handleManualDecision('dynamic_pricing')} 
                size="sm" 
                variant="outline"
              >
                <DollarSign className="w-4 h-4 mr-1" />
                Optimize Price
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {recentDecisions.map((decision) => {
              const Icon = getDecisionIcon(decision.type);
              return (
                <Card key={decision.id} className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      decision.executed ? 'bg-green-100' : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        decision.executed ? 'text-green-600' : 'text-gray-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold capitalize">
                          {decision.type.replace(/_/g, ' ')}
                        </h3>
                        <div className="flex items-center gap-2">
                          <Badge variant={decision.executed ? 'default' : 'secondary'}>
                            {decision.executed ? 'Executed' : 'Pending'}
                          </Badge>
                          <Badge variant="outline">
                            {(decision.confidence * 100).toFixed(0)}% confidence
                          </Badge>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">
                        {decision.reasoning.join(' • ')}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {new Date(decision.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Market Mirror */}
        <TabsContent value="market" className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">
            {language === 'ar' ? 'مرآة السوق الحية' : 'Live Market Mirror'}
          </h2>

          {marketMirror && (
            <>
              {/* Live Metrics */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">
                  {language === 'ar' ? 'مقاييس السوق' : 'Market Metrics'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-white">
                    <div className="text-2xl font-bold text-blue-900">
                      {marketMirror.live_metrics.supply_density.toFixed(2)}
                    </div>
                    <div className="text-sm text-blue-700">Supply Density</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-green-50 to-white">
                    <div className="text-2xl font-bold text-green-900">
                      {marketMirror.live_metrics.demand_density.toFixed(2)}
                    </div>
                    <div className="text-sm text-green-700">Demand Density</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-purple-50 to-white">
                    <div className="text-2xl font-bold text-purple-900">
                      {marketMirror.live_metrics.supply_demand_ratio.toFixed(2)}
                    </div>
                    <div className="text-sm text-purple-700">S/D Ratio</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gradient-to-br from-orange-50 to-white">
                    <div className="text-2xl font-bold text-orange-900 uppercase">
                      {marketMirror.live_metrics.market_temperature}
                    </div>
                    <div className="text-sm text-orange-700">Market Temp</div>
                  </div>
                </div>
              </Card>

              {/* Pricing Insights */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">
                  {language === 'ar' ? 'رؤى التسعير' : 'Pricing Insights'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Current Price</span>
                      <span className="text-2xl font-bold">{marketMirror.pricing_insights.current_pricing} AED</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Optimal Price</span>
                      <span className="text-2xl font-bold text-green-600">{marketMirror.pricing_insights.optimal_pricing} AED</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Savings Opportunity</span>
                      <span className="text-lg font-semibold text-blue-600">{marketMirror.pricing_insights.savings_opportunity} AED</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className={`text-4xl font-bold ${
                      marketMirror.pricing_insights.price_trend === 'up' 
                        ? 'text-red-600' 
                        : 'text-green-600'
                    }`}>
                      {marketMirror.pricing_insights.price_trend === 'up' ? '↗' : '↘'}
                      <div className="text-sm font-normal text-muted-foreground mt-2">
                        Price Trend
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* User Education Tips */}
              <Card className="p-6 bg-gradient-to-br from-amber-50 to-white border-amber-200">
                <h3 className="font-semibold mb-4 text-amber-900">
                  {language === 'ar' ? 'نصائح التحسين' : 'Optimization Tips'}
                </h3>
                <div className="space-y-3">
                  {marketMirror.user_education.demand_based_tips.map((tip: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-amber-800">
                      <TrendingUp className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </div>
                  ))}
                  {marketMirror.user_education.cost_optimization_tips.map((tip: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-amber-800">
                      <DollarSign className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </div>
                  ))}
                  {marketMirror.user_education.timing_optimization_tips.map((tip: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-amber-800">
                      <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Recent Events */}
        <TabsContent value="events" className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">
            {language === 'ar' ? 'الأحداث الأخيرة' : 'Recent Events'}
          </h2>
          <div className="space-y-2">
            {recentEvents.map((event) => (
              <Card key={event.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge variant="outline" className="mb-2">{event.type}</Badge>
                    <div className="font-medium">{event.source}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(event.timestamp).toLocaleString()}
                    </div>
                  </div>
                  {event.location && (
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </Card>
            ))}
            {recentEvents.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No events captured yet
              </div>
            )}
          </div>
        </TabsContent>

        {/* System Health */}
        <TabsContent value="health" className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">
            {language === 'ar' ? 'صحة النظام' : 'System Health'}
          </h2>

          {healthStatus && (
            <>
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Service Health</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(healthStatus.service_health).map(([service, status]: [string, any]) => (
                    <div key={service} className="flex items-center gap-2">
                      {status === 'healthy' ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : status === 'degraded' ? (
                        <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                      <span className="text-sm capitalize">{service.replace(/_/g, ' ')}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Data Health</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Completeness</span>
                        <span className="font-semibold">{(healthStatus.data_health.data_completeness * 100).toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-600"
                          style={{ width: `${healthStatus.data_health.data_completeness * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Accuracy</span>
                        <span className="font-semibold">{(healthStatus.data_health.data_accuracy * 100).toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600"
                          style={{ width: `${healthStatus.data_health.data_accuracy * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Freshness</span>
                        <span className="font-semibold">{(healthStatus.data_health.data_freshness * 100).toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-purple-600"
                          style={{ width: `${healthStatus.data_health.data_freshness * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-4">ML Performance</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Model Accuracy</span>
                      <Badge variant="secondary">{(healthStatus.ml_health.model_accuracy * 100).toFixed(0)}%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Prediction Latency</span>
                      <Badge variant="secondary">{healthStatus.ml_health.prediction_latency}ms</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Feature Drift</span>
                      <Badge variant="secondary">{(healthStatus.ml_health.feature_drift * 100).toFixed(1)}%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Model Status</span>
                      <Badge variant="default">{healthStatus.ml_health.model_freshness}</Badge>
                    </div>
                  </div>
                </Card>
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
