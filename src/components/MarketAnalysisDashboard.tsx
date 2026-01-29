import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Globe, 
  Target,
  Award,
  Zap,
  Shield,
  Star,
  CheckCircle2,
  XCircle,
  MinusCircle,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Percent,
  Sparkles,
  Crown,
  Rocket
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart as RePieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from './ui/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface Competitor {
  name: string;
  logo: string;
  marketShare: number;
  revenue: string;
  users: string;
  countries: number;
  rating: number;
  founded: number;
  valuation: string;
}

interface FeatureComparison {
  feature: string;
  wassel: boolean | string;
  uber: boolean | string;
  careem: boolean | string;
  lyft: boolean | string;
  blablacar: boolean | string;
}

export function MarketAnalysisDashboard() {
  const { language } = useLanguage();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'competitors' | 'features' | 'revenue'>('overview');

  // Competitor data
  const competitors: Competitor[] = [
    {
      name: 'Uber',
      logo: '🚗',
      marketShare: 32,
      revenue: '$31.9B',
      users: '131M',
      countries: 72,
      rating: 4.1,
      founded: 2009,
      valuation: '$140B'
    },
    {
      name: 'Careem',
      logo: '🚕',
      marketShare: 18,
      revenue: '$2.1B',
      users: '50M',
      countries: 15,
      rating: 4.3,
      founded: 2012,
      valuation: '$3.1B'
    },
    {
      name: 'Lyft',
      logo: '🚙',
      marketShare: 15,
      revenue: '$4.1B',
      users: '22M',
      countries: 2,
      rating: 4.0,
      founded: 2012,
      valuation: '$15B'
    },
    {
      name: 'BlaBlaCar',
      logo: '🚘',
      marketShare: 12,
      revenue: '$120M',
      users: '100M',
      countries: 22,
      rating: 4.5,
      founded: 2006,
      valuation: '$2B'
    },
    {
      name: 'Wassel',
      logo: '✨',
      marketShare: 0.5,
      revenue: '$0M (Projected: $6.84M-$24M)',
      users: '0 (Target: 500K Y1)',
      countries: 1,
      rating: 4.8,
      founded: 2024,
      valuation: '$50M (Projected)'
    }
  ];

  // Feature comparison matrix
  const featureComparison: FeatureComparison[] = [
    { feature: 'Ride Sharing', wassel: true, uber: true, careem: true, lyft: true, blablacar: true },
    { feature: 'Package Delivery', wassel: true, uber: true, careem: true, lyft: false, blablacar: false },
    { feature: 'BNPL Payment (Tabby/Tamara)', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Cryptocurrency Payments', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'AI Voice Assistant', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'AR Navigation', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Blockchain Ride Verification', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Ride Social Features', wassel: true, uber: false, careem: false, lyft: false, blablacar: 'Basic' },
    { feature: 'Carbon Offset Program', wassel: true, uber: true, careem: false, lyft: true, blablacar: true },
    { feature: 'Subscription Plans', wassel: true, uber: true, careem: false, lyft: false, blablacar: false },
    { feature: 'Dynamic Surge Pricing', wassel: true, uber: true, careem: true, lyft: true, blablacar: false },
    { feature: 'Advertising Marketplace', wassel: true, uber: true, careem: false, lyft: false, blablacar: false },
    { feature: 'NFT Loyalty Rewards', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Pet Transport', wassel: true, uber: 'Select markets', careem: false, lyft: false, blablacar: false },
    { feature: 'Medical Transport', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Elderly Care Transport', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Disability-Friendly Service', wassel: true, uber: 'Limited', careem: false, lyft: 'Limited', blablacar: false },
    { feature: 'School Transport', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Airport Shuttle Service', wassel: true, uber: true, careem: true, lyft: false, blablacar: false },
    { feature: 'Inter-city Travel', wassel: true, uber: false, careem: false, lyft: false, blablacar: true },
    { feature: 'Motorcycle Rentals', wassel: true, uber: false, careem: 'Bike', lyft: false, blablacar: false },
    { feature: 'Freight Shipping', wassel: true, uber: 'Freight', careem: false, lyft: false, blablacar: false },
    { feature: 'Corporate Events Transport', wassel: true, uber: 'Limited', careem: false, lyft: false, blablacar: false },
    { feature: 'Wedding & Special Events', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'VIP Concierge Service', wassel: true, uber: 'Lux only', careem: false, lyft: false, blablacar: false },
    { feature: 'Recurring Rides', wassel: true, uber: 'Limited', careem: false, lyft: false, blablacar: true },
    { feature: 'Multi-stop Planning', wassel: true, uber: true, careem: 'Limited', lyft: true, blablacar: false },
    { feature: 'Ride Splitting', wassel: true, uber: true, careem: false, lyft: true, blablacar: true },
    { feature: 'Business Accounts', wassel: true, uber: true, careem: true, lyft: true, blablacar: false },
    { feature: 'Real-time Messaging', wassel: true, uber: true, careem: true, lyft: true, blablacar: true },
    { feature: 'In-app Chat Translation', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'SOS Emergency Button', wassel: true, uber: true, careem: true, lyft: true, blablacar: 'Basic' },
    { feature: 'Live Ride Sharing', wassel: true, uber: true, careem: true, lyft: true, blablacar: false },
    { feature: 'Driver Training Platform', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Full RTL Support', wassel: true, uber: 'Partial', careem: true, lyft: false, blablacar: false },
    { feature: 'Multi-currency', wassel: true, uber: true, careem: true, lyft: false, blablacar: true },
    { feature: 'Glassmorphism UI', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'In-ride Entertainment', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'Weather-based Pricing', wassel: true, uber: false, careem: false, lyft: false, blablacar: false },
    { feature: 'ML Route Optimization', wassel: true, uber: true, careem: 'Basic', lyft: true, blablacar: false },
  ];

  // Market share data
  const marketShareData = competitors.map(c => ({
    name: c.name,
    value: c.marketShare,
    color: c.name === 'Wassel' ? '#8B5CF6' : c.name === 'Uber' ? '#000000' : c.name === 'Careem' ? '#00A859' : c.name === 'Lyft' ? '#FF00BF' : '#00AFF0'
  }));

  // Revenue projection data
  const revenueProjectionData = [
    { year: 'Year 1', conservative: 6.84, moderate: 12.5, optimistic: 24, market: 0.5 },
    { year: 'Year 2', conservative: 15.2, moderate: 28.4, optimistic: 52, market: 1.2 },
    { year: 'Year 3', conservative: 32.8, moderate: 61.5, optimistic: 118, market: 2.8 },
    { year: 'Year 4', conservative: 68.4, moderate: 128.2, optimistic: 245, market: 5.5 },
    { year: 'Year 5', conservative: 142.5, moderate: 267.3, optimistic: 510, market: 11.2 },
  ];

  // Revenue streams breakdown
  const revenueStreamsData = [
    { name: 'Ride Commissions', value: 45, amount: '$3.08M' },
    { name: 'Subscription Plans', value: 20, amount: '$1.37M' },
    { name: 'Dynamic Pricing', value: 15, amount: '$1.03M' },
    { name: 'Advertising', value: 10, amount: '$0.68M' },
    { name: 'Loyalty Cashback', value: 5, amount: '$0.34M' },
    { name: 'Carbon Offsets', value: 3, amount: '$0.21M' },
    { name: 'Other Services', value: 2, amount: '$0.13M' },
  ];

  const COLORS = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1'];

  // Competitive advantages
  const competitiveAdvantages = [
    {
      title: language === 'ar' ? 'التكنولوجيا المتقدمة' : 'Advanced Technology',
      description: language === 'ar' ? 'مساعد صوتي بالذكاء الاصطناعي، ملاحة الواقع المعزز، وواجهة مستخدم حديثة' : 'AI Voice Assistant, AR Navigation, Modern Glassmorphism UI',
      score: 95,
      icon: Sparkles
    },
    {
      title: language === 'ar' ? 'خيارات الدفع المرنة' : 'Flexible Payment Options',
      description: language === 'ar' ? 'تابي وتمارا BNPL - ميزة فريدة في السوق' : 'Tabby & Tamara BNPL - Unique in market',
      score: 90,
      icon: DollarSign
    },
    {
      title: language === 'ar' ? 'خدمات شاملة' : 'Comprehensive Services',
      description: language === 'ar' ? '18 خدمة متخصصة مقابل 3-5 في المنافسين' : '18 specialized services vs 3-5 in competitors',
      score: 100,
      icon: Award
    },
    {
      title: language === 'ar' ? 'الدعم ثنائي اللغة' : 'Bilingual Support',
      description: language === 'ar' ? 'دعم كامل RTL للعربية والإنجليزية' : 'Full RTL Arabic & English support',
      score: 85,
      icon: Globe
    },
    {
      title: language === 'ar' ? 'الميزات الاجتماعية' : 'Social Features',
      description: language === 'ar' ? 'ميزات Ride Social الفريدة للتواصل' : 'Unique Ride Social features for engagement',
      score: 82,
      icon: Users
    },
    {
      title: language === 'ar' ? 'نموذج الإيرادات' : 'Revenue Model',
      description: language === 'ar' ? '7 مصادر دخل متنوعة' : '7 diverse revenue streams',
      score: 80,
      icon: TrendingUp
    }
  ];

  // Radar chart data for competitive analysis
  const radarData = [
    { subject: 'Technology', wassel: 95, uber: 75, careem: 70, industry: 65 },
    { subject: 'Features', wassel: 100, uber: 70, careem: 68, industry: 60 },
    { subject: 'UI/UX', wassel: 92, uber: 72, careem: 70, industry: 65 },
    { subject: 'Payment Options', wassel: 95, uber: 65, careem: 60, industry: 55 },
    { subject: 'Service Variety', wassel: 100, uber: 60, careem: 55, industry: 50 },
    { subject: 'Market Reach', wassel: 40, uber: 95, careem: 85, industry: 70 },
  ];

  // Growth metrics
  const growthMetrics = [
    {
      label: language === 'ar' ? 'معدل النمو المتوقع (السنة 1)' : 'Projected Growth Rate (Y1)',
      value: '245%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      label: language === 'ar' ? 'الحصة السوقية المستهدفة (السنة 3)' : 'Target Market Share (Y3)',
      value: '2.8%',
      trend: 'up',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      label: language === 'ar' ? 'معدل اكتساب العملاء' : 'Customer Acquisition Rate',
      value: '+30%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      label: language === 'ar' ? 'عائد الاستثمار المتوقع' : 'Expected ROI',
      value: '340%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-emerald-600'
    }
  ];

  const renderFeatureIcon = (value: boolean | string) => {
    if (value === true) {
      return <CheckCircle2 className="w-5 h-5 text-green-600" />;
    } else if (value === false) {
      return <XCircle className="w-5 h-5 text-red-400" />;
    } else {
      return (
        <div className="flex items-center gap-1">
          <MinusCircle className="w-5 h-5 text-yellow-600" />
          <span className="text-xs text-gray-600">{value}</span>
        </div>
      );
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="flex items-center justify-center gap-3">
          <BarChart3 className="w-8 h-8 text-primary" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent">
            {language === 'ar' ? 'تحليل السوق والمنافسين' : 'Market Analysis & Competitor Comparison'}
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {language === 'ar' 
            ? 'تحليل شامل لموقع وصل في سوق مشاركة الرحلات مع مقارنة تفصيلية بالمنافسين الرئيسيين'
            : 'Comprehensive analysis of Wassel\'s position in the ride-sharing market with detailed competitor comparison'}
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['overview', 'competitors', 'features', 'revenue'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={cn(
              'px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap',
              selectedTab === tab
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800'
            )}
          >
            {tab === 'overview' && (language === 'ar' ? 'نظرة عامة' : 'Overview')}
            {tab === 'competitors' && (language === 'ar' ? 'المنافسون' : 'Competitors')}
            {tab === 'features' && (language === 'ar' ? 'مقارنة الميزات' : 'Feature Comparison')}
            {tab === 'revenue' && (language === 'ar' ? 'الإيرادات المتوقعة' : 'Revenue Projections')}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {selectedTab === 'overview' && (
        <div className="space-y-6">
          {/* Growth Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {growthMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn('p-3 rounded-lg bg-gradient-to-br', 
                      metric.color === 'text-green-600' ? 'from-green-500/20 to-emerald-500/20' :
                      metric.color === 'text-blue-600' ? 'from-blue-500/20 to-cyan-500/20' :
                      metric.color === 'text-purple-600' ? 'from-purple-500/20 to-pink-500/20' :
                      'from-emerald-500/20 to-teal-500/20'
                    )}>
                      <Icon className={cn('w-6 h-6', metric.color)} />
                    </div>
                    {metric.trend === 'up' ? (
                      <ArrowUpRight className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="text-3xl font-bold mb-1">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Market Share Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-primary" />
                {language === 'ar' ? 'حصة السوق الحالية' : 'Current Market Share'}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RePieChart>
                  <Pie
                    data={marketShareData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {marketShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Radar Chart - Competitive Analysis */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                {language === 'ar' ? 'التحليل التنافسي' : 'Competitive Analysis'}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Wassel" dataKey="wassel" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
                  <Radar name="Uber" dataKey="uber" stroke="#000000" fill="#000000" fillOpacity={0.3} />
                  <Radar name="Careem" dataKey="careem" stroke="#00A859" fill="#00A859" fillOpacity={0.3} />
                  <Radar name="Industry Avg" dataKey="industry" stroke="#6B7280" fill="#6B7280" fillOpacity={0.2} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Competitive Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Crown className="w-5 h-5 text-primary" />
              {language === 'ar' ? 'المزايا التنافسية' : 'Competitive Advantages'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {competitiveAdvantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg border border-gray-200/50 dark:border-gray-700/50 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{advantage.title}</h4>
                        <p className="text-sm text-muted-foreground">{advantage.description}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{language === 'ar' ? 'النتيجة' : 'Score'}</span>
                        <span className="font-semibold text-primary">{advantage.score}/100</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${advantage.score}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="bg-gradient-to-r from-primary to-purple-600 h-2 rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}

      {/* Competitors Tab */}
      {selectedTab === 'competitors' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {competitors.map((competitor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border shadow-lg',
                  competitor.name === 'Wassel' 
                    ? 'border-primary/50 ring-2 ring-primary/20' 
                    : 'border-gray-200/50 dark:border-gray-700/50'
                )}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Logo & Basic Info */}
                  <div className="flex items-center gap-4 md:w-64">
                    <div className="text-6xl">{competitor.logo}</div>
                    <div>
                      <h3 className="text-2xl font-bold flex items-center gap-2">
                        {competitor.name}
                        {competitor.name === 'Wassel' && <Rocket className="w-5 h-5 text-primary" />}
                      </h3>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold">{competitor.rating}</span>
                        <span className="text-sm text-muted-foreground ml-2">Founded {competitor.founded}</span>
                      </div>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Market Share</div>
                      <div className="text-xl font-bold text-primary">{competitor.marketShare}%</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Annual Revenue</div>
                      <div className="text-xl font-bold">{competitor.revenue}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Active Users</div>
                      <div className="text-xl font-bold">{competitor.users}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Countries</div>
                      <div className="text-xl font-bold flex items-center gap-1">
                        <Globe className="w-4 h-4 text-primary" />
                        {competitor.countries}
                      </div>
                    </div>
                  </div>

                  {/* Valuation */}
                  <div className="md:w-40">
                    <div className="text-sm text-muted-foreground mb-1">Valuation</div>
                    <div className="text-2xl font-bold text-green-600">{competitor.valuation}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Features Tab */}
      {selectedTab === 'features' && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold text-primary">Wassel</th>
                    <th className="px-6 py-4 text-center font-semibold">Uber</th>
                    <th className="px-6 py-4 text-center font-semibold">Careem</th>
                    <th className="px-6 py-4 text-center font-semibold">Lyft</th>
                    <th className="px-6 py-4 text-center font-semibold">BlaBlaCar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
                  {featureComparison.map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50"
                    >
                      <td className="px-6 py-4 font-medium">{row.feature}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">{renderFeatureIcon(row.wassel)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">{renderFeatureIcon(row.uber)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">{renderFeatureIcon(row.careem)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">{renderFeatureIcon(row.lyft)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">{renderFeatureIcon(row.blablacar)}</div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Feature Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl p-6 border border-green-500/20">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="text-2xl font-bold">40/40</span>
              </div>
              <div className="text-sm text-muted-foreground">Wassel Features (100%)</div>
            </div>
            <div className="bg-gradient-to-br from-gray-500/10 to-gray-600/10 rounded-xl p-6 border border-gray-500/20">
              <div className="flex items-center gap-3 mb-2">
                <MinusCircle className="w-6 h-6 text-gray-600" />
                <span className="text-2xl font-bold">23/40</span>
              </div>
              <div className="text-sm text-muted-foreground">Uber Features (58%)</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-6 h-6 text-blue-600" />
                <span className="text-2xl font-bold">18</span>
              </div>
              <div className="text-sm text-muted-foreground">Unique Wassel Features</div>
            </div>
          </div>
        </div>
      )}

      {/* Revenue Tab */}
      {selectedTab === 'revenue' && (
        <div className="space-y-6">
          {/* Revenue Projection Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              {language === 'ar' ? 'توقعات الإيرادات (5 سنوات)' : '5-Year Revenue Projections'}
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={revenueProjectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis label={{ value: 'Revenue ($M)', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="conservative" stroke="#10B981" name="Conservative" strokeWidth={2} />
                <Line type="monotone" dataKey="moderate" stroke="#8B5CF6" name="Moderate" strokeWidth={3} />
                <Line type="monotone" dataKey="optimistic" stroke="#F59E0B" name="Optimistic" strokeWidth={2} />
                <Line type="monotone" dataKey="market" stroke="#6B7280" name="Market Share %" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Revenue Streams Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-primary" />
                {language === 'ar' ? 'توزيع مصادر الإيرادات' : 'Revenue Streams Distribution'}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RePieChart>
                  <Pie
                    data={revenueStreamsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {revenueStreamsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-4">
                {language === 'ar' ? 'تفاصيل مصادر الإيرادات' : 'Revenue Streams Details'}
              </h3>
              <div className="space-y-3">
                {revenueStreamsData.map((stream, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50/50 dark:bg-gray-900/50">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                      <span className="font-medium">{stream.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{stream.amount}</div>
                      <div className="text-sm text-muted-foreground">{stream.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Key Revenue Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-6 h-6 text-purple-600" />
                <span className="text-sm text-muted-foreground">Year 1 Revenue</span>
              </div>
              <div className="text-3xl font-bold mb-1">$6.84M - $24M</div>
              <div className="text-sm text-green-600 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Conservative to Optimistic
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-6 h-6 text-blue-600" />
                <span className="text-sm text-muted-foreground">Target Users (Y1)</span>
              </div>
              <div className="text-3xl font-bold mb-1">500,000</div>
              <div className="text-sm text-blue-600 flex items-center gap-1">
                <Target className="w-4 h-4" />
                Active Monthly Users
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl p-6 border border-green-500/20">
              <div className="flex items-center gap-3 mb-2">
                <Percent className="w-6 h-6 text-green-600" />
                <span className="text-sm text-muted-foreground">BNPL Impact</span>
              </div>
              <div className="text-3xl font-bold mb-1">+30-35%</div>
              <div className="text-sm text-green-600 flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" />
                Conversion Rate Increase
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}