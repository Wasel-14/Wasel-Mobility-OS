import { motion } from 'motion/react';
import { 
  CheckCircle2, Circle, AlertCircle, Clock,
  Wallet, ShoppingCart, Bot, Trophy, Building2, Leaf,
  TrendingUp, Target, Zap, Globe
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface FeatureCategory {
  id: string;
  name: string;
  nameAr: string;
  completion: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  icon: any;
  color: string;
  features: {
    name: string;
    status: 'complete' | 'partial' | 'missing';
  }[];
  investment: string;
  timeline: string;
}

export function SuperAppCompletionDashboard() {
  const overallCompletion = 72; // Current platform completion

  const categories: FeatureCategory[] = [
    {
      id: 'financial',
      name: 'Financial Services & Digital Wallet',
      nameAr: 'الخدمات المالية والمحفظة الرقمية',
      completion: 25,
      priority: 'critical',
      icon: Wallet,
      color: 'from-red-500 to-orange-600',
      investment: '$900K - $1.48M',
      timeline: '6-12 months',
      features: [
        { name: 'Digital Wallet (Full)', status: 'partial' },
        { name: 'Bill Payments', status: 'missing' },
        { name: 'Insurance Products', status: 'missing' },
        { name: 'Credit & Lending', status: 'missing' },
        { name: 'Savings & Investment', status: 'missing' },
      ]
    },
    {
      id: 'marketplace',
      name: 'Marketplace & Commerce',
      nameAr: 'السوق والتجارة الإلكترونية',
      completion: 15,
      priority: 'high',
      icon: ShoppingCart,
      color: 'from-orange-500 to-yellow-600',
      investment: '$1.3M - $2.1M',
      timeline: '12-24 months',
      features: [
        { name: 'Food Ordering Platform', status: 'partial' },
        { name: 'Grocery Delivery', status: 'missing' },
        { name: 'E-commerce Marketplace', status: 'missing' },
        { name: 'Services Marketplace', status: 'missing' },
        { name: 'Ticket Booking', status: 'missing' },
      ]
    },
    {
      id: 'ai-tech',
      name: 'Advanced AI & Technology',
      nameAr: 'الذكاء الاصطناعي والتكنولوجيا',
      completion: 40,
      priority: 'medium',
      icon: Bot,
      color: 'from-blue-500 to-purple-600',
      investment: '$750K - $1.2M',
      timeline: '12-18 months',
      features: [
        { name: 'AI Chatbot', status: 'partial' },
        { name: 'AR Navigation (Production)', status: 'partial' },
        { name: 'Ride Prediction AI', status: 'missing' },
        { name: 'Voice Commands', status: 'missing' },
        { name: 'Smart Scheduling', status: 'missing' },
      ]
    },
    {
      id: 'gamification',
      name: 'Gamification & Social',
      nameAr: 'التلعيب والمميزات الاجتماعية',
      completion: 35,
      priority: 'medium',
      icon: Trophy,
      color: 'from-purple-500 to-pink-600',
      investment: '$300K - $480K',
      timeline: '6-10 months',
      features: [
        { name: 'Loyalty Points', status: 'complete' },
        { name: 'Referral Program', status: 'complete' },
        { name: 'Badges & Achievements', status: 'missing' },
        { name: 'Social Feed', status: 'missing' },
        { name: 'Leaderboards', status: 'missing' },
      ]
    },
    {
      id: 'business',
      name: 'Business & Enterprise Tools',
      nameAr: 'أدوات الأعمال والمؤسسات',
      completion: 50,
      priority: 'medium',
      icon: Building2,
      color: 'from-cyan-500 to-blue-600',
      investment: '$750K - $1.25M',
      timeline: '10-18 months',
      features: [
        { name: 'Business Accounts', status: 'complete' },
        { name: 'Fleet Management', status: 'missing' },
        { name: 'Corporate Dashboard', status: 'partial' },
        { name: 'Developer API', status: 'missing' },
        { name: 'White-label Platform', status: 'missing' },
      ]
    },
    {
      id: 'lifestyle',
      name: 'Entertainment & Lifestyle',
      nameAr: 'الترفيه ونمط الحياة',
      completion: 10,
      priority: 'low',
      icon: Leaf,
      color: 'from-green-500 to-emerald-600',
      investment: '$410K - $730K',
      timeline: '6-12 months',
      features: [
        { name: 'In-ride Entertainment', status: 'missing' },
        { name: 'News & Content Hub', status: 'missing' },
        { name: 'Mini-games', status: 'missing' },
        { name: 'Carbon Tracking (Detailed)', status: 'partial' },
        { name: 'Health Protocols', status: 'partial' },
      ]
    },
  ];

  const getPriorityBadge = (priority: string) => {
    const styles = {
      critical: 'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400',
      high: 'bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/30 dark:text-orange-400',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-400',
      low: 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400',
    };
    return styles[priority as keyof typeof styles];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'partial':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <Circle className="w-4 h-4 text-gray-400" />;
    }
  };

  const totalInvestment = '$4.66M - $7.64M';
  const timeline = '3-4 years';
  const targetCompletion = 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-slate-900 dark:to-purple-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Super App Completion Analysis
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive gap analysis showing 25-30% of world-class Super App features still missing
          </p>
        </motion.div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-2xl" />
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Current Completion
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-blue-600">{overallCompletion}%</div>
                <Progress value={overallCompletion} className="mt-2" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-2xl" />
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Missing Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-orange-600">{targetCompletion - overallCompletion}%</div>
                <p className="text-sm text-muted-foreground mt-1">To reach world-class status</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-2xl" />
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Total Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{totalInvestment}</div>
                <p className="text-sm text-muted-foreground mt-1">Required to complete</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl" />
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-purple-600">{timeline}</div>
                <p className="text-sm text-muted-foreground mt-1">To 100% completion</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Feature Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-1">{category.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{category.nameAr}</p>
                      </div>
                    </div>
                    <Badge className={getPriorityBadge(category.priority)}>
                      {category.priority.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Completion</span>
                      <span className={`text-lg font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                        {category.completion}%
                      </span>
                    </div>
                    <Progress value={category.completion} className="h-2" />
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {category.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        {getStatusIcon(feature.status)}
                        <span className={feature.status === 'complete' ? 'text-muted-foreground line-through' : ''}>
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Investment & Timeline */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-800 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Investment</p>
                      <p className="text-sm font-semibold">{category.investment}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Timeline</p>
                      <p className="text-sm font-semibold">{category.timeline}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Competitive Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Competitive Positioning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <th className="text-left py-3 px-4 text-sm font-semibold">Super App</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold">Overall</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold">Transport</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold">Wallet</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold">Commerce</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold">AI/Tech</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200 dark:border-gray-800 bg-blue-50 dark:bg-blue-900/20">
                      <td className="py-3 px-4 font-semibold">Wassel (Current)</td>
                      <td className="text-center py-3 px-4 font-bold text-blue-600">70%</td>
                      <td className="text-center py-3 px-4">95%</td>
                      <td className="text-center py-3 px-4">20%</td>
                      <td className="text-center py-3 px-4">10%</td>
                      <td className="text-center py-3 px-4">40%</td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <td className="py-3 px-4">WeChat</td>
                      <td className="text-center py-3 px-4 font-bold text-green-600">95%</td>
                      <td className="text-center py-3 px-4">60%</td>
                      <td className="text-center py-3 px-4">100%</td>
                      <td className="text-center py-3 px-4">90%</td>
                      <td className="text-center py-3 px-4">90%</td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <td className="py-3 px-4">Grab</td>
                      <td className="text-center py-3 px-4 font-bold">90%</td>
                      <td className="text-center py-3 px-4">95%</td>
                      <td className="text-center py-3 px-4">95%</td>
                      <td className="text-center py-3 px-4">100%</td>
                      <td className="text-center py-3 px-4">60%</td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <td className="py-3 px-4">Gojek</td>
                      <td className="text-center py-3 px-4 font-bold">88%</td>
                      <td className="text-center py-3 px-4">95%</td>
                      <td className="text-center py-3 px-4">90%</td>
                      <td className="text-center py-3 px-4">100%</td>
                      <td className="text-center py-3 px-4">55%</td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-gray-800 bg-purple-50 dark:bg-purple-900/20">
                      <td className="py-3 px-4 font-semibold">Wassel (Target)</td>
                      <td className="text-center py-3 px-4 font-bold text-purple-600">90%+</td>
                      <td className="text-center py-3 px-4">95%</td>
                      <td className="text-center py-3 px-4">100%</td>
                      <td className="text-center py-3 px-4">95%</td>
                      <td className="text-center py-3 px-4">85%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-600" />
                Recommended Next Steps
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-gray-900 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                  <div className="font-semibold text-blue-600 mb-2">Phase 1: Foundation (6-12 months)</div>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>✅ Digital Wallet (full features)</li>
                    <li>✅ Bill Payments</li>
                    <li>✅ Food Ordering Platform</li>
                    <li>✅ Grocery Delivery</li>
                    <li>✅ AI Chatbot</li>
                  </ul>
                  <div className="mt-3 text-sm font-semibold text-blue-600">
                    Investment: $900K - $1.48M
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                  <div className="font-semibold text-orange-600 mb-2">Phase 2: Expansion (12-24 months)</div>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>✅ E-commerce Marketplace</li>
                    <li>✅ Services Marketplace</li>
                    <li>✅ Insurance Products</li>
                    <li>✅ Ride Prediction AI</li>
                    <li>✅ Ticket Booking</li>
                  </ul>
                  <div className="mt-3 text-sm font-semibold text-orange-600">
                    Investment: $1.3M - $2.1M
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                  <div className="font-semibold text-purple-600 mb-2">Phase 3: Optimization (24-36 months)</div>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>✅ Fleet Management</li>
                    <li>✅ Credit & Lending</li>
                    <li>✅ Gamification System</li>
                    <li>✅ Social Features</li>
                    <li>✅ AR Navigation</li>
                  </ul>
                  <div className="mt-3 text-sm font-semibold text-purple-600">
                    Investment: $1.35M - $2.23M
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
