import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  Activity,
  Users,
  Car,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  MapPin,
  Zap,
  AlertTriangle,
  RefreshCw,
  Server,
  Database,
  Wifi,
  Globe,
  Shield,
  CreditCard,
  MessageSquare,
  Bell
} from 'lucide-react';

interface SystemHealth {
  service: string;
  status: 'operational' | 'degraded' | 'down';
  latency: number;
  uptime: number;
  lastCheck: string;
}

interface LaunchMetrics {
  totalUsers: number;
  activeUsers: number;
  totalDrivers: number;
  activeDrivers: number;
  totalTrips: number;
  completedTrips: number;
  revenue: number;
  avgRating: number;
}

export function LaunchDashboard() {
  const [metrics, setMetrics] = useState<LaunchMetrics>({
    totalUsers: 0,
    activeUsers: 0,
    totalDrivers: 0,
    activeDrivers: 0,
    totalTrips: 0,
    completedTrips: 0,
    revenue: 0,
    avgRating: 0
  });

  const [systemHealth, setSystemHealth] = useState<SystemHealth[]>([
    { service: 'Frontend', status: 'operational', latency: 120, uptime: 99.99, lastCheck: new Date().toISOString() },
    { service: 'Backend API', status: 'operational', latency: 200, uptime: 99.95, lastCheck: new Date().toISOString() },
    { service: 'Database', status: 'operational', latency: 50, uptime: 100, lastCheck: new Date().toISOString() },
    { service: 'Google Maps', status: 'operational', latency: 180, uptime: 99.9, lastCheck: new Date().toISOString() },
    { service: 'Stripe', status: 'operational', latency: 250, uptime: 99.99, lastCheck: new Date().toISOString() },
    { service: 'Twilio SMS', status: 'operational', latency: 300, uptime: 99.8, lastCheck: new Date().toISOString() },
    { service: 'Firebase', status: 'operational', latency: 150, uptime: 99.95, lastCheck: new Date().toISOString() },
  ]);

  const [alerts, setAlerts] = useState<Array<{ id: string; severity: 'info' | 'warning' | 'critical'; message: string; time: string }>>([
    { id: '1', severity: 'info', message: 'Launch day monitoring started', time: new Date().toISOString() }
  ]);

  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        refreshMetrics();
      }, 10000); // Refresh every 10 seconds

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const refreshMetrics = async () => {
    try {
      // TODO: Replace with actual API calls
      // const response = await fetch('/api/launch/metrics');
      // const data = await response.json();
      
      // Simulate real-time updates
      setMetrics(prev => ({
        totalUsers: prev.totalUsers + Math.floor(Math.random() * 3),
        activeUsers: Math.max(1, prev.activeUsers + Math.floor(Math.random() * 5) - 2),
        totalDrivers: prev.totalDrivers,
        activeDrivers: Math.max(0, prev.activeDrivers + Math.floor(Math.random() * 3) - 1),
        totalTrips: prev.totalTrips + Math.floor(Math.random() * 2),
        completedTrips: prev.completedTrips + (Math.random() > 0.7 ? 1 : 0),
        revenue: prev.revenue + (Math.random() > 0.7 ? Math.random() * 50 : 0),
        avgRating: 4.5 + Math.random() * 0.5
      }));

      // Randomly update system health
      setSystemHealth(prev => prev.map(service => ({
        ...service,
        latency: service.latency + Math.floor(Math.random() * 40) - 20,
        lastCheck: new Date().toISOString()
      })));

      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error refreshing metrics:', error);
      addAlert('critical', 'Failed to refresh metrics');
    }
  };

  const addAlert = (severity: 'info' | 'warning' | 'critical', message: string) => {
    const newAlert = {
      id: Date.now().toString(),
      severity,
      message,
      time: new Date().toISOString()
    };
    setAlerts(prev => [newAlert, ...prev].slice(0, 10)); // Keep last 10 alerts
  };

  const getStatusColor = (status: SystemHealth['status']) => {
    switch (status) {
      case 'operational': return 'text-green-400 bg-green-500/20';
      case 'degraded': return 'text-yellow-400 bg-yellow-500/20';
      case 'down': return 'text-red-400 bg-red-500/20';
    }
  };

  const getAlertColor = (severity: 'info' | 'warning' | 'critical') => {
    switch (severity) {
      case 'info': return 'border-blue-500/30 bg-blue-500/10';
      case 'warning': return 'border-yellow-500/30 bg-yellow-500/10';
      case 'critical': return 'border-red-500/30 bg-red-500/10';
    }
  };

  const getAlertIcon = (severity: 'info' | 'warning' | 'critical') => {
    switch (severity) {
      case 'info': return <Activity className="w-4 h-4 text-blue-400" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'critical': return <AlertCircle className="w-4 h-4 text-red-400" />;
    }
  };

  const overallHealth = systemHealth.every(s => s.status === 'operational') ? 'operational' :
                        systemHealth.some(s => s.status === 'down') ? 'down' : 'degraded';

  const launchProgress = Math.min(100, (metrics.completedTrips / 100) * 100); // Target: 100 trips on day 1

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-olive-400 bg-clip-text text-transparent">
            🚀 Launch Day Operations
          </h1>
          <p className="text-gray-400 mt-2">Real-time monitoring and metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right text-sm">
            <p className="text-gray-400">Last Update</p>
            <p className="text-white font-mono">{lastUpdate.toLocaleTimeString()}</p>
          </div>
          <Button
            onClick={() => setAutoRefresh(!autoRefresh)}
            variant={autoRefresh ? 'default' : 'outline'}
            size="sm"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
            {autoRefresh ? 'Auto' : 'Manual'}
          </Button>
          <Button onClick={refreshMetrics} size="sm" variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Overall System Status */}
      <Card className={`border-2 ${
        overallHealth === 'operational' 
          ? 'bg-green-900/20 border-green-500/50' 
          : overallHealth === 'degraded'
          ? 'bg-yellow-900/20 border-yellow-500/50'
          : 'bg-red-900/20 border-red-500/50'
      }`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {overallHealth === 'operational' ? (
                <CheckCircle className="w-12 h-12 text-green-400" />
              ) : overallHealth === 'degraded' ? (
                <AlertTriangle className="w-12 h-12 text-yellow-400" />
              ) : (
                <AlertCircle className="w-12 h-12 text-red-400" />
              )}
              <div>
                <h2 className={`text-2xl font-bold ${
                  overallHealth === 'operational' ? 'text-green-400' : 
                  overallHealth === 'degraded' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {overallHealth === 'operational' ? '✅ All Systems Operational' :
                   overallHealth === 'degraded' ? '⚠️ Degraded Performance' :
                   '🚨 System Issues Detected'}
                </h2>
                <p className="text-gray-300 mt-1">
                  {overallHealth === 'operational' 
                    ? 'Wassel is running smoothly. All integrations working correctly.'
                    : overallHealth === 'degraded'
                    ? 'Some services experiencing issues. Monitoring closely.'
                    : 'Critical systems down. Immediate action required!'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Launch Progress</p>
              <p className="text-4xl font-bold text-teal-400 mt-1">{launchProgress.toFixed(0)}%</p>
              <p className="text-xs text-gray-500 mt-1">Target: 100 trips</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-900/50 border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Users</p>
                <p className="text-3xl font-bold text-white mt-2">{metrics.totalUsers}</p>
                <p className="text-xs text-green-400 mt-1">
                  {metrics.activeUsers} active now
                </p>
              </div>
              <Users className="w-10 h-10 text-teal-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Active Drivers</p>
                <p className="text-3xl font-bold text-white mt-2">{metrics.activeDrivers}</p>
                <p className="text-xs text-gray-400 mt-1">
                  of {metrics.totalDrivers} total
                </p>
              </div>
              <Car className="w-10 h-10 text-olive-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Trips Today</p>
                <p className="text-3xl font-bold text-white mt-2">{metrics.totalTrips}</p>
                <p className="text-xs text-green-400 mt-1">
                  {metrics.completedTrips} completed
                </p>
              </div>
              <MapPin className="w-10 h-10 text-burgundy-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Revenue</p>
                <p className="text-3xl font-bold text-white mt-2">AED {metrics.revenue.toFixed(0)}</p>
                <p className="text-xs text-gray-400 mt-1">
                  ⭐ {metrics.avgRating.toFixed(1)} avg rating
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Launch Day Progress */}
      <Card className="bg-gray-900/50 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-teal-400" />
            Day 1 Goals Progress
          </CardTitle>
          <CardDescription>Track key milestones for successful launch</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">User Registrations (Target: 50)</span>
                <span className="text-white font-semibold">{metrics.totalUsers} / 50</span>
              </div>
              <Progress value={(metrics.totalUsers / 50) * 100} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Active Drivers (Target: 20)</span>
                <span className="text-white font-semibold">{metrics.totalDrivers} / 20</span>
              </div>
              <Progress value={(metrics.totalDrivers / 20) * 100} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Completed Trips (Target: 100)</span>
                <span className="text-white font-semibold">{metrics.completedTrips} / 100</span>
              </div>
              <Progress value={(metrics.completedTrips / 100) * 100} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Revenue (Target: AED 5,000)</span>
                <span className="text-white font-semibold">AED {metrics.revenue.toFixed(0)} / 5,000</span>
              </div>
              <Progress value={(metrics.revenue / 5000) * 100} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Health */}
      <Card className="bg-gray-900/50 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="w-5 h-5 text-teal-400" />
            System Health Monitor
          </CardTitle>
          <CardDescription>Real-time status of all integrations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {systemHealth.map((service) => {
              const Icon = service.service === 'Frontend' ? Globe :
                          service.service === 'Backend API' ? Server :
                          service.service === 'Database' ? Database :
                          service.service === 'Google Maps' ? MapPin :
                          service.service === 'Stripe' ? CreditCard :
                          service.service === 'Twilio SMS' ? MessageSquare :
                          Bell;

              return (
                <div
                  key={service.service}
                  className="p-4 rounded-lg border border-gray-800 bg-gray-800/30"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-teal-400" />
                      <div>
                        <h4 className="font-semibold text-white">{service.service}</h4>
                        <p className="text-xs text-gray-500">
                          Last check: {new Date(service.lastCheck).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(service.status)}>
                      {service.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-400">Latency</p>
                      <p className="text-white font-semibold">{service.latency}ms</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Uptime</p>
                      <p className="text-white font-semibold">{service.uptime.toFixed(2)}%</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card className="bg-gray-900/50 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-teal-400" />
            Recent Alerts
          </CardTitle>
          <CardDescription>System notifications and warnings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {alerts.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No alerts</p>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border ${getAlertColor(alert.severity)}`}
                >
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.severity)}
                    <div className="flex-1">
                      <p className="text-white">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(alert.time).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
