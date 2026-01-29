import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Car,
  TrendingUp,
  TrendingDown,
  MapPin,
  DollarSign,
  Leaf,
  Star,
  Clock,
  Calendar,
  Award,
  Target,
  Activity,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Navigation,
  Zap,
  Sun,
  Sunset,
  Moon,
  CloudRain,
  Download,
  Share2,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar
} from 'recharts';

interface TripsAnalyticsDashboardProps {
  onNavigate?: (page: string) => void;
}

export function TripsAnalyticsDashboard({ onNavigate }: TripsAnalyticsDashboardProps) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('week'); // week, month, year

  // Summary Statistics
  const stats = {
    totalTrips: { value: 147, growth: 8, trend: 'up' },
    distance: { value: 543, unit: 'km', growth: 12, trend: 'up' },
    totalSpent: { value: 325, unit: 'AED', growth: -5, trend: 'down' },
    co2Saved: { value: 65.2, unit: 'kg', growth: 15, trend: 'up' }
  };

  // Role-based activity
  const roleActivity = {
    asDriver: {
      trips: 58,
      earned: 4850,
      hours: 87,
      rating: 4.9
    },
    asPassenger: {
      trips: 89,
      spent: 3250,
      hours: 142,
      rating: 4.8
    }
  };

  // User rating breakdown
  const ratingData = {
    overall: 4.8,
    totalReviews: 147,
    breakdown: [
      { stars: 5, count: 112, percentage: 76 },
      { stars: 4, count: 28, percentage: 19 },
      { stars: 3, count: 5, percentage: 3 },
      { stars: 2, count: 2, percentage: 2 },
      { stars: 1, count: 0, percentage: 0 }
    ]
  };

  // Trips by time of day
  const tripsByTime = [
    { name: 'Morning', en: 'Morning', ar: 'الصباح', value: 12, percentage: 8, icon: Sun, color: '#f59e0b' },
    { name: 'Afternoon', en: 'Afternoon', ar: 'الظهيرة', value: 28, percentage: 19, icon: Sun, color: '#fb923c' },
    { name: 'Evening', en: 'Evening', ar: 'المساء', value: 45, percentage: 31, icon: Sunset, color: '#f97316' },
    { name: 'Night', en: 'Night', ar: 'الليل', value: 62, percentage: 42, icon: Moon, color: '#8b5cf6' }
  ];

  // Trends data
  const trendsData = [
    { month: 'Jan', ar: 'يناير', trips: 12, distance: 145, earnings: 420 },
    { month: 'Feb', ar: 'فبراير', trips: 18, distance: 210, earnings: 580 },
    { month: 'Mar', ar: 'مارس', trips: 15, distance: 180, earnings: 510 },
    { month: 'Apr', ar: 'أبريل', trips: 22, distance: 265, earnings: 720 },
    { month: 'May', ar: 'مايو', trips: 28, distance: 320, earnings: 890 },
    { month: 'Jun', ar: 'يونيو', trips: 32, distance: 385, earnings: 1050 },
    { month: 'Jul', ar: 'يوليو', trips: 20, distance: 240, earnings: 650 }
  ];

  // Top routes
  const topRoutes = [
    { 
      from: { en: 'Dubai Marina', ar: 'دبي مارينا' },
      to: { en: 'Downtown', ar: 'وسط المدينة' },
      trips: 24,
      distance: 12.5,
      avgTime: 18,
      savings: 45
    },
    { 
      from: { en: 'Sharjah', ar: 'الشارقة' },
      to: { en: 'Dubai Mall', ar: 'دبي مول' },
      trips: 18,
      distance: 25.3,
      avgTime: 35,
      savings: 68
    },
    { 
      from: { en: 'JBR', ar: 'جي بي آر' },
      to: { en: 'Business Bay', ar: 'الخليج التجاري' },
      trips: 15,
      distance: 8.2,
      avgTime: 12,
      savings: 28
    },
    { 
      from: { en: 'Abu Dhabi', ar: 'أبوظبي' },
      to: { en: 'Dubai', ar: 'دبي' },
      trips: 12,
      distance: 140,
      avgTime: 90,
      savings: 120
    }
  ];

  // Trip types breakdown
  const tripTypes = [
    { type: 'Carpool', ar: 'التنقل المشترك', count: 68, percentage: 46, color: '#008080' },
    { type: 'Solo', ar: 'فردي', count: 42, percentage: 29, color: '#607D4B' },
    { type: 'Delivery', ar: 'التوصيل', count: 22, percentage: 15, color: '#f59e0b' },
    { type: 'Luxury', ar: 'فاخر', count: 10, percentage: 7, color: '#8b5cf6' },
    { type: 'School', ar: 'المدرسة', count: 5, percentage: 3, color: '#3b82f6' }
  ];

  // Weekly activity
  const weeklyActivity = [
    { day: 'Mon', ar: 'الاثنين', trips: 18, hours: 5.2 },
    { day: 'Tue', ar: 'الثلاثاء', trips: 22, hours: 6.8 },
    { day: 'Wed', ar: 'الأربعاء', trips: 25, hours: 7.5 },
    { day: 'Thu', ar: 'الخميس', trips: 28, hours: 8.2 },
    { day: 'Fri', ar: 'الجمعة', trips: 32, hours: 9.5 },
    { day: 'Sat', ar: 'السبت', trips: 15, hours: 4.2 },
    { day: 'Sun', ar: 'الأحد', trips: 12, hours: 3.5 }
  ];

  const COLORS = ['#008080', '#607D4B', '#f59e0b', '#8b5cf6', '#3b82f6'];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008080] to-teal-600 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            {isRTL ? 'تحليلات الرحلات' : 'Trips Analytics'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isRTL ? 'نظرة شاملة على أدائك ونشاطك' : 'Comprehensive view of your performance and activity'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            {isRTL ? 'تصفية' : 'Filter'}
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            {isRTL ? 'تصدير' : 'Export'}
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            {isRTL ? 'مشاركة' : 'Share'}
          </Button>
        </div>
      </motion.div>

      {/* Time Range Selector */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-2"
      >
        {['week', 'month', 'year'].map((range) => (
          <Button
            key={range}
            variant={timeRange === range ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange(range)}
            className="capitalize"
          >
            {isRTL 
              ? (range === 'week' ? 'أسبوع' : range === 'month' ? 'شهر' : 'سنة')
              : range
            }
          </Button>
        ))}
      </motion.div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: { en: 'Total Trips', ar: 'إجمالي الرحلات' },
            value: stats.totalTrips.value,
            growth: stats.totalTrips.growth,
            trend: stats.totalTrips.trend,
            icon: Car,
            color: 'from-blue-500 to-indigo-600',
            suffix: ''
          },
          {
            label: { en: 'Distance Traveled', ar: 'المسافة المقطوعة' },
            value: stats.distance.value,
            growth: stats.distance.growth,
            trend: stats.distance.trend,
            icon: Navigation,
            color: 'from-teal-500 to-cyan-600',
            suffix: ' km'
          },
          {
            label: { en: 'Total Spent', ar: 'إجمالي الإنفاق' },
            value: stats.totalSpent.value,
            growth: stats.totalSpent.growth,
            trend: stats.totalSpent.trend,
            icon: DollarSign,
            color: 'from-amber-500 to-orange-600',
            suffix: ' AED'
          },
          {
            label: { en: 'CO₂ Saved', ar: 'CO₂ المحفوظ' },
            value: stats.co2Saved.value,
            growth: stats.co2Saved.growth,
            trend: stats.co2Saved.trend,
            icon: Leaf,
            color: 'from-green-500 to-emerald-600',
            suffix: ' kg'
          }
        ].map((stat, idx) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="hover:shadow-lg transition-all cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`${stat.trend === 'up' ? 'text-green-600 border-green-200' : 'text-red-600 border-red-200'}`}
                    >
                      <TrendIcon className="w-3 h-3 mr-1" />
                      {stat.growth}%
                    </Badge>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                  >
                    <p className="text-3xl font-bold">{stat.value}{stat.suffix}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {isRTL ? stat.label.ar : stat.label.en}
                    </p>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Role-Based Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-2 gap-6"
      >
        {/* As Driver */}
        <Card className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#008080] to-teal-600 flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              {isRTL ? 'كسائق' : 'As Driver'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-teal-500/10">
                <p className="text-2xl font-bold text-teal-600">{roleActivity.asDriver.trips}</p>
                <p className="text-sm text-muted-foreground">{isRTL ? 'رحلات' : 'Trips'}</p>
              </div>
              <div className="p-4 rounded-xl bg-teal-500/10">
                <p className="text-2xl font-bold text-teal-600">{roleActivity.asDriver.hours}h</p>
                <p className="text-sm text-muted-foreground">{isRTL ? 'ساعات' : 'Hours'}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-200">
              <div className="flex items-center justify-between">
                <span className="font-medium">{isRTL ? 'الأرباح' : 'Earned'}</span>
                <span className="text-2xl font-bold text-green-600">{roleActivity.asDriver.earned} AED</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t">
              <span className="text-sm text-muted-foreground">{isRTL ? 'التقييم' : 'Rating'}</span>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-bold">{roleActivity.asDriver.rating}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* As Passenger */}
        <Card className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#607D4B] to-green-700 flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              {isRTL ? 'كراكب' : 'As Passenger'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-green-500/10">
                <p className="text-2xl font-bold text-green-600">{roleActivity.asPassenger.trips}</p>
                <p className="text-sm text-muted-foreground">{isRTL ? 'رحلات' : 'Trips'}</p>
              </div>
              <div className="p-4 rounded-xl bg-green-500/10">
                <p className="text-2xl font-bold text-green-600">{roleActivity.asPassenger.hours}h</p>
                <p className="text-sm text-muted-foreground">{isRTL ? 'ساعات' : 'Hours'}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-200">
              <div className="flex items-center justify-between">
                <span className="font-medium">{isRTL ? 'الإنفاق' : 'Spent'}</span>
                <span className="text-2xl font-bold text-amber-600">{roleActivity.asPassenger.spent} AED</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t">
              <span className="text-sm text-muted-foreground">{isRTL ? 'التقييم' : 'Rating'}</span>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-bold">{roleActivity.asPassenger.rating}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* User Rating Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              {isRTL ? 'تقييمك الإجمالي' : 'Your Overall Rating'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Overall Rating */}
              <div className="text-center md:text-left">
                <div className="inline-flex items-end gap-2 mb-4">
                  <span className="text-7xl font-bold">{ratingData.overall}</span>
                  <span className="text-3xl text-muted-foreground mb-2">/ 5.0</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-8 h-8 ${
                        star <= Math.round(ratingData.overall) 
                          ? 'fill-amber-400 text-amber-400' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  {isRTL ? 'بناءً على' : 'Based on'} {ratingData.totalReviews} {isRTL ? 'تقييم' : 'reviews'}
                </p>
              </div>

              {/* Rating Breakdown */}
              <div className="space-y-2">
                {ratingData.breakdown.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-16">
                      <span className="text-sm font-medium">{item.stars}</span>
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    </div>
                    <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-amber-400 to-amber-500"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabbed Analytics Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 h-12">
            <TabsTrigger value="overview">{isRTL ? 'نظرة عامة' : 'Overview'}</TabsTrigger>
            <TabsTrigger value="trends">{isRTL ? 'الاتجاهات' : 'Trends'}</TabsTrigger>
            <TabsTrigger value="routes">{isRTL ? 'المسارات' : 'Top Routes'}</TabsTrigger>
            <TabsTrigger value="breakdown">{isRTL ? 'التفصيل' : 'Breakdown'}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Trips by Time of Day */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  {isRTL ? 'الرحلات حسب الوقت' : 'Trips by Time of Day'}
                </CardTitle>
                <CardDescription>
                  {isRTL ? 'نشاطك على مدار اليوم' : 'Your activity throughout the day'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Chart */}
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RePieChart>
                        <Pie
                          data={tripsByTime}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                          animationBegin={0}
                          animationDuration={800}
                        >
                          {tripsByTime.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </RePieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Legend */}
                  <div className="space-y-3">
                    {tripsByTime.map((time, idx) => {
                      const Icon = time.icon;
                      return (
                        <motion.div
                          key={time.name}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + idx * 0.1 }}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${time.color}20` }}
                            >
                              <Icon className="w-5 h-5" style={{ color: time.color }} />
                            </div>
                            <div>
                              <p className="font-medium">{isRTL ? time.ar : time.en}</p>
                              <p className="text-sm text-muted-foreground">{time.value} {isRTL ? 'رحلة' : 'trips'}</p>
                            </div>
                          </div>
                          <Badge 
                            variant="outline"
                            className="text-lg font-bold"
                            style={{ color: time.color, borderColor: time.color }}
                          >
                            {time.percentage}%
                          </Badge>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {isRTL ? 'النشاط الأسبوعي' : 'Weekly Activity'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyActivity}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis 
                        dataKey={isRTL ? 'ar' : 'day'} 
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                          borderRadius: '12px',
                          border: 'none',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                      />
                      <Bar 
                        dataKey="trips" 
                        fill="#008080" 
                        radius={[8, 8, 0, 0]}
                        animationBegin={0}
                        animationDuration={800}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {isRTL ? 'اتجاهات النمو' : 'Growth Trends'}
                </CardTitle>
                <CardDescription>
                  {isRTL ? 'تتبع أدائك على مدار الأشهر' : 'Track your performance over months'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendsData}>
                      <defs>
                        <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#008080" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#008080" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#607D4B" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#607D4B" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey={isRTL ? 'ar' : 'month'} tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                          borderRadius: '12px',
                          border: 'none',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                      />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="trips" 
                        stroke="#008080" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorTrips)" 
                        animationBegin={0}
                        animationDuration={1000}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="earnings" 
                        stroke="#607D4B" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorEarnings)"
                        animationBegin={200}
                        animationDuration={1000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Top Routes Tab */}
          <TabsContent value="routes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {isRTL ? 'المسارات الأكثر استخداماً' : 'Most Traveled Routes'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topRoutes.map((route, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full bg-teal-500" />
                          <span className="font-semibold">{isRTL ? route.from.ar : route.from.en}</span>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <div className="w-px h-4 bg-gray-300 ml-1" />
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                          <span className="font-semibold">{isRTL ? route.to.ar : route.to.en}</span>
                        </div>
                      </div>
                      <Badge className="bg-primary text-white">
                        {route.trips} {isRTL ? 'رحلة' : 'trips'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Navigation className="w-3 h-3" />
                        {route.distance} km
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {route.avgTime} min
                      </div>
                      <div className="flex items-center gap-1 text-green-600">
                        <Leaf className="w-3 h-3" />
                        {route.savings} AED
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Breakdown Tab */}
          <TabsContent value="breakdown" className="space-y-6">
            {/* Trip Types */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  {isRTL ? 'أنواع الرحلات' : 'Trip Types'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tripTypes.map((type, idx) => (
                    <motion.div
                      key={type.type}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white"
                        style={{ backgroundColor: type.color }}
                      >
                        {type.count}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{isRTL ? type.ar : type.type}</span>
                          <span className="text-sm text-muted-foreground">{type.percentage}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${type.percentage}%` }}
                            transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
                            className="h-full"
                            style={{ backgroundColor: type.color }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
