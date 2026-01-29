import { useState } from 'react';
import { 
  AlertTriangle,
  TrendingDown,
  MapPin,
  Users,
  Shield,
  DollarSign,
  Zap,
  Globe,
  Building2,
  FileText,
  Headphones,
  Truck,
  Wifi,
  Database,
  Lock,
  Scale,
  Target,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  Sparkles,
  Clock,
  Activity,
  TrendingUp,
  Brain,
  Server,
  Cloud
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './ui/utils';
import { useLanguage } from '../contexts/LanguageContext';
import {
  BarChart,
  Bar,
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

interface Gap {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  impact: string;
  status: 'not-started' | 'in-progress' | 'planned';
  priority: number;
  estimatedCost?: string;
  timeline?: string;
  dependencies?: string[];
  solution?: string;
}

export function GapAnalysisDashboard() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');

  // Comprehensive gap analysis
  const gaps: Gap[] = [
    // CRITICAL GAPS
    {
      id: 'GAP-001',
      title: language === 'ar' ? 'تغطية جغرافية محدودة' : 'Limited Geographic Coverage',
      description: language === 'ar' ? 'العمليات الحالية في دولة واحدة فقط (الإمارات) مقارنة بـ 72 دولة لأوبر' : 'Currently operating in only 1 country (UAE) vs Uber\'s 72 countries',
      severity: 'critical',
      category: 'Market Reach',
      impact: 'Limits market share potential to 2.8% max in Year 3. Missing $91B global market opportunity.',
      status: 'planned',
      priority: 1,
      estimatedCost: '$50M - $200M',
      timeline: 'Year 2-5',
      solution: 'Phased GCC expansion (Year 2), followed by MENA expansion (Year 3-4), selective Asia markets (Year 5)',
      dependencies: ['Series B funding', 'Regulatory approvals', 'Local partnerships']
    },
    {
      id: 'GAP-002',
      title: language === 'ar' ? 'عدم وجود قاعدة مستخدمين' : 'Zero User Base',
      description: language === 'ar' ? 'لا يوجد مستخدمون حاليون مقابل 131 مليون مستخدم لأوبر' : 'Current users: 0 vs Uber\'s 131M users',
      severity: 'critical',
      category: 'User Acquisition',
      impact: 'No network effects, no revenue, no market validation. Critical for survival.',
      status: 'in-progress',
      priority: 1,
      estimatedCost: '$3M - $5M (Year 1)',
      timeline: 'Months 1-12',
      solution: 'Aggressive user acquisition campaign: 50% referral bonuses, free rides for early adopters, influencer partnerships',
      dependencies: ['Series A funding', 'Marketing team', 'Launch readiness']
    },
    {
      id: 'GAP-003',
      title: language === 'ar' ? 'عدم وجود سائقين' : 'Zero Driver Network',
      description: language === 'ar' ? 'لا يوجد سائقون مسجلون - البنية التحتية الحرجة مفقودة' : 'No registered drivers - critical supply-side missing',
      severity: 'critical',
      category: 'Operations',
      impact: 'Cannot fulfill any ride requests. Platform is non-functional without driver supply.',
      status: 'in-progress',
      priority: 1,
      estimatedCost: '$2M - $4M (Year 1)',
      timeline: 'Months 1-6',
      solution: 'Driver acquisition program: Sign-up bonuses (2,000 AED), zero commission first month, guaranteed earnings',
      dependencies: ['Background check system', 'Training platform', 'Insurance partnerships']
    },
    {
      id: 'GAP-004',
      title: language === 'ar' ? 'لا يوجد تمويل سلسلة A' : 'Series A Funding Not Secured',
      description: language === 'ar' ? 'تحتاج 15 مليون دولار لسلسلة A ولكن لم يتم التأمين بعد' : 'Need $15M Series A but not yet secured',
      severity: 'critical',
      category: 'Funding',
      impact: 'Cannot execute go-to-market strategy. Platform launch at risk. 6-month runway remaining.',
      status: 'in-progress',
      priority: 1,
      estimatedCost: 'N/A',
      timeline: 'Q1-Q2 2026',
      solution: 'Active fundraising: Pitch to 30+ VCs, demonstrate prototype, leverage existing seed traction',
      dependencies: ['MVP completion', 'Market validation', 'Strong pitch deck']
    },
    {
      id: 'GAP-005',
      title: language === 'ar' ? 'عدم اكتمال التكامل مع Tabby و Tamara' : 'Incomplete Tabby & Tamara Integration',
      description: language === 'ar' ? 'واجهات API الخلفية للمدفوعات BNPL وwebhooks غير متكاملة' : 'Backend APIs and webhooks for BNPL payments not integrated',
      severity: 'critical',
      category: 'Technology',
      impact: 'Key differentiator (BNPL) non-functional. Losing 30-35% conversion rate advantage.',
      status: 'not-started',
      priority: 2,
      estimatedCost: '$50K - $100K',
      timeline: '4-6 weeks',
      solution: 'Complete Tabby/Tamara SDK integration, implement webhook handlers, build checkout flows, test payment cycles',
      dependencies: ['Merchant accounts with Tabby/Tamara', 'PCI compliance', 'Backend server deployment']
    },

    // HIGH PRIORITY GAPS
    {
      id: 'GAP-006',
      title: language === 'ar' ? 'لا يوجد اعتراف بالعلامة التجارية' : 'Zero Brand Recognition',
      description: language === 'ar' ? 'علامة تجارية جديدة تمامًا في سوق يهيمن عليه أوبر وكريم' : 'Completely new brand in market dominated by Uber and Careem',
      severity: 'high',
      category: 'Marketing',
      impact: 'High customer acquisition cost (CAC). Trust barrier. Requires 3x marketing spend vs established brands.',
      status: 'planned',
      priority: 2,
      estimatedCost: '$3M - $5M (Year 1)',
      timeline: 'Months 1-12',
      solution: 'Aggressive branding campaign: PR blitz, influencer partnerships, outdoor advertising, sponsorships',
      dependencies: ['Marketing budget', 'Brand agency', 'Launch event']
    },
    {
      id: 'GAP-007',
      title: language === 'ar' ? 'تكامل AR غير مكتمل' : 'Incomplete AR Navigation',
      description: language === 'ar' ? 'ميزة الواقع المعزز في مرحلة النموذج الأولي - غير جاهزة للإنتاج' : 'AR feature in prototype stage - not production-ready',
      severity: 'high',
      category: 'Technology',
      impact: 'Major differentiator unavailable at launch. Competitive advantage delayed 6-12 months.',
      status: 'in-progress',
      priority: 3,
      estimatedCost: '$300K - $500K',
      timeline: '6-9 months',
      solution: 'Complete AR SDK integration, optimize performance, test on multiple devices, build fallback system',
      dependencies: ['AR specialist hire', 'Device testing lab', 'Apple ARKit/Google ARCore licenses']
    },
    {
      id: 'GAP-008',
      title: language === 'ar' ? 'المساعد الصوتي بالذكاء الاصطناعي محدود' : 'Limited AI Voice Assistant',
      description: language === 'ar' ? 'قدرات معالجة اللغة الطبيعية الأساسية فقط - تفتقر إلى الفهم المتقدم' : 'Basic NLP capabilities only - lacks advanced understanding',
      severity: 'high',
      category: 'Technology',
      impact: 'Voice assistant less capable than advertised. May not meet user expectations.',
      status: 'in-progress',
      priority: 4,
      estimatedCost: '$200K - $400K',
      timeline: '4-6 months',
      solution: 'Integrate advanced NLP models, train on transportation domain, add multilingual support, implement context awareness',
      dependencies: ['AI/ML team', 'Training data', 'GPT-4/Claude API access']
    },
    {
      id: 'GAP-009',
      title: language === 'ar' ? 'لا توجد شراكات تأمينية' : 'No Insurance Partnerships',
      description: language === 'ar' ? 'لم يتم تأمين تغطية التأمين التجاري للرحلات' : 'Commercial ride insurance coverage not secured',
      severity: 'high',
      category: 'Regulatory',
      impact: 'Cannot legally operate without proper insurance. Major liability risk. Platform launch blocked.',
      status: 'not-started',
      priority: 1,
      estimatedCost: '$500K - $1M annually',
      timeline: '2-3 months',
      solution: 'Partner with major insurance providers (AXA, Allianz, MetLife), negotiate fleet coverage, implement claims system',
      dependencies: ['Legal team', 'RTA approval', 'Driver verification system']
    },
    {
      id: 'GAP-010',
      title: language === 'ar' ? 'نقص في فريق خدمة العملاء' : 'Customer Support Team Missing',
      description: language === 'ar' ? 'لا يوجد فريق دعم مخصص - الدردشة الآلية فقط' : 'No dedicated support team - chatbot only',
      severity: 'high',
      category: 'Operations',
      impact: 'Poor customer experience. Unable to handle disputes, complaints, or complex issues. Churn risk.',
      status: 'planned',
      priority: 3,
      estimatedCost: '$600K - $1.2M annually',
      timeline: 'Before launch',
      solution: 'Hire 24/7 support team (20 agents), implement ticketing system, create knowledge base, SLA targets',
      dependencies: ['Office space', 'Support software', 'Training program']
    },

    // MEDIUM PRIORITY GAPS
    {
      id: 'GAP-011',
      title: language === 'ar' ? 'قدرة خادم محدودة' : 'Limited Server Capacity',
      description: language === 'ar' ? 'البنية التحتية الحالية تدعم 10,000 مستخدم متزامن فقط' : 'Current infrastructure supports only 10K concurrent users',
      severity: 'medium',
      category: 'Technology',
      impact: 'Platform crashes if user base grows beyond 10K concurrent. Scalability bottleneck.',
      status: 'planned',
      priority: 4,
      estimatedCost: '$200K - $500K',
      timeline: 'Ongoing',
      solution: 'Implement auto-scaling, CDN optimization, database sharding, load balancing, microservices architecture',
      dependencies: ['DevOps team', 'Cloud infrastructure budget', 'Performance monitoring']
    },
    {
      id: 'GAP-012',
      title: language === 'ar' ? 'عدم وجود شراكات الشركات' : 'No Corporate Partnerships',
      description: language === 'ar' ? 'لا توجد صفقات B2B مع الشركات أو الفنادق أو المطارات' : 'No B2B deals with companies, hotels, or airports',
      severity: 'medium',
      category: 'Business Development',
      impact: 'Missing high-volume, recurring revenue opportunities. B2B could represent 20-30% of revenue.',
      status: 'not-started',
      priority: 5,
      estimatedCost: '$100K - $300K (BD team)',
      timeline: 'Months 6-12',
      solution: 'Hire BD team, target Fortune 500 companies in UAE, create corporate packages, airport shuttle contracts',
      dependencies: ['Business accounts feature', 'Enterprise dashboard', 'Invoicing system']
    },
    {
      id: 'GAP-013',
      title: language === 'ar' ? 'نقص في برنامج تدريب السائقين' : 'Driver Training Program Incomplete',
      description: language === 'ar' ? 'لا يوجد تدريب رسمي أو شهادة للسائقين' : 'No formal driver training or certification program',
      severity: 'medium',
      category: 'Operations',
      impact: 'Inconsistent service quality. Safety risks. Lower driver ratings. Brand reputation damage.',
      status: 'not-started',
      priority: 6,
      estimatedCost: '$150K - $250K',
      timeline: '3-4 months',
      solution: 'Develop online training platform, mandatory certification, monthly refresher courses, safety protocols',
      dependencies: ['Training content', 'LMS platform', 'Certification process']
    },
    {
      id: 'GAP-014',
      title: language === 'ar' ? 'تحليلات محدودة' : 'Limited Analytics Capability',
      description: language === 'ar' ? 'التحليلات الأساسية فقط - تفتقر إلى الرؤى التنبؤية' : 'Basic analytics only - lacks predictive insights',
      severity: 'medium',
      category: 'Technology',
      impact: 'Cannot optimize pricing, routes, or demand forecasting. Missing data-driven decision making.',
      status: 'in-progress',
      priority: 7,
      estimatedCost: '$100K - $200K',
      timeline: '3-6 months',
      solution: 'Implement ML-based analytics, demand prediction, route optimization, churn prediction, LTV modeling',
      dependencies: ['Data science team', 'Data warehouse', 'BI tools (Tableau/Power BI)']
    },
    {
      id: 'GAP-015',
      title: language === 'ar' ? 'عدم وجود محتوى تسويقي' : 'No Marketing Content',
      description: language === 'ar' ? 'لا توجد مدونة أو تحسين محركات البحث أو محتوى فيديو' : 'No blog, SEO, or video content available',
      severity: 'medium',
      category: 'Marketing',
      impact: 'High CAC due to paid-only acquisition. Missing organic growth channel. Poor search visibility.',
      status: 'not-started',
      priority: 8,
      estimatedCost: '$80K - $150K annually',
      timeline: 'Months 3-12',
      solution: 'Content marketing strategy, SEO optimization, YouTube channel, social media presence, influencer content',
      dependencies: ['Content team', 'SEO specialist', 'Video production']
    },

    // LOW PRIORITY GAPS
    {
      id: 'GAP-016',
      title: language === 'ar' ? 'عدم وجود برنامج سفير' : 'No Ambassador Program',
      description: language === 'ar' ? 'لا يوجد ممثلون محليون في الأحياء' : 'No local neighborhood representatives',
      severity: 'low',
      category: 'Marketing',
      impact: 'Slower grassroots adoption. Missing community building opportunities.',
      status: 'not-started',
      priority: 9,
      estimatedCost: '$50K - $100K',
      timeline: 'Year 2',
      solution: 'Create ambassador program with incentives, local event presence, community engagement',
      dependencies: ['Ambassador platform', 'Incentive structure', 'Community guidelines']
    },
    {
      id: 'GAP-017',
      title: language === 'ar' ? 'محفظة الملكية الفكرية محدودة' : 'Limited IP Portfolio',
      description: language === 'ar' ? 'لا توجد براءات اختراع على تقنية AR/AI' : 'No patents filed on AR/AI technology',
      severity: 'low',
      category: 'Legal',
      impact: 'Technology can be copied by competitors. Weak defensibility. Lower valuation.',
      status: 'not-started',
      priority: 10,
      estimatedCost: '$100K - $200K',
      timeline: 'Year 1-2',
      solution: 'File patents for AR navigation system, AI voice assistant architecture, blockchain verification',
      dependencies: ['Patent attorney', 'Technical documentation', 'Prior art research']
    },
    {
      id: 'GAP-018',
      title: language === 'ar' ? 'عدم وجود تطبيق للسائقين' : 'No Dedicated Driver App',
      description: language === 'ar' ? 'تطبيق واحد للركاب والسائقين - غير محسن' : 'Single app for riders and drivers - not optimized',
      severity: 'low',
      category: 'Technology',
      impact: 'Suboptimal driver experience. Confusion. Feature bloat in main app.',
      status: 'planned',
      priority: 11,
      estimatedCost: '$150K - $250K',
      timeline: 'Year 2',
      solution: 'Build dedicated driver app with earnings dashboard, heat maps, shift planning, direct communication',
      dependencies: ['Mobile dev team', 'App store approval', 'Backend API updates']
    },
    {
      id: 'GAP-019',
      title: language === 'ar' ? 'عدم وجود برنامج الإحالة التلقائي' : 'No Automated Referral System',
      description: language === 'ar' ? 'برنامج الإحالة موجود ولكن يدوي/محدود' : 'Referral program exists but manual/limited',
      severity: 'low',
      category: 'Technology',
      impact: 'Missing viral growth potential. Manual tracking is error-prone and slow.',
      status: 'in-progress',
      priority: 12,
      estimatedCost: '$30K - $60K',
      timeline: '6-8 weeks',
      solution: 'Build automated referral tracking, instant rewards, social sharing integration, gamification',
      dependencies: ['Backend development', 'Payment system integration', 'Social API access']
    },
    {
      id: 'GAP-020',
      title: language === 'ar' ? 'مكتبة محتوى تعليمي محدودة' : 'Limited Educational Content',
      description: language === 'ar' ? 'لا توجد أدلة أو برامج تعليمية أو محتوى مساعدة للمستخدمين الجدد' : 'No guides, tutorials, or help content for new users',
      severity: 'low',
      category: 'Customer Support',
      impact: 'Higher support ticket volume. User frustration. Slower onboarding.',
      status: 'not-started',
      priority: 13,
      estimatedCost: '$20K - $40K',
      timeline: '2-3 months',
      solution: 'Create video tutorials, interactive guides, FAQ database, in-app tooltips, onboarding flow',
      dependencies: ['Content writer', 'Video production', 'UX designer']
    },
    {
      id: 'GAP-021',
      title: language === 'ar' ? 'لا توجد عملة مشفرة فعلية' : 'No Actual Cryptocurrency Support',
      description: language === 'ar' ? 'تم الإعلان عن مدفوعات العملات المشفرة ولكن لم يتم تنفيذها' : 'Cryptocurrency payments announced but not implemented',
      severity: 'low',
      category: 'Technology',
      impact: 'Feature listed but non-functional. Credibility issue if advertised.',
      status: 'not-started',
      priority: 14,
      estimatedCost: '$80K - $150K',
      timeline: 'Year 2',
      solution: 'Integrate crypto payment gateway (Coinbase Commerce, BitPay), wallet support, conversion to fiat',
      dependencies: ['Regulatory approval', 'Crypto exchange partnership', 'Compliance team']
    },
    {
      id: 'GAP-022',
      title: language === 'ar' ? 'لا يوجد NFT فعلي للمكافآت' : 'No Actual NFT Loyalty Program',
      description: language === 'ar' ? 'تم الإعلان عن مكافآت NFT ولكن لم يتم بناؤها' : 'NFT rewards announced but not built',
      severity: 'low',
      category: 'Technology',
      impact: 'Innovative feature missing. May be too early for market adoption anyway.',
      status: 'not-started',
      priority: 15,
      estimatedCost: '$100K - $200K',
      timeline: 'Year 2-3',
      solution: 'Build NFT minting system, create reward tiers as NFTs, integrate Web3 wallet, marketplace',
      dependencies: ['Blockchain developer', 'Smart contract audit', 'NFT artwork', 'Wallet integration']
    },
    {
      id: 'GAP-023',
      title: language === 'ar' ? 'التحقق من blockchain غير مطور' : 'Blockchain Verification Not Developed',
      description: language === 'ar' ? 'ميزة التحقق من الرحلة على blockchain غير موجودة' : 'Blockchain ride verification feature doesn\'t exist',
      severity: 'low',
      category: 'Technology',
      impact: 'Listed as differentiator but unavailable. Transparency feature missing.',
      status: 'not-started',
      priority: 16,
      estimatedCost: '$150K - $300K',
      timeline: 'Year 2',
      solution: 'Implement ride data hashing to blockchain, create verification portal, immutable trip records',
      dependencies: ['Blockchain infrastructure', 'Smart contracts', 'Node setup', 'Gas fee management']
    }
  ];

  // Gap statistics
  const gapsBySeverity = {
    critical: gaps.filter(g => g.severity === 'critical').length,
    high: gaps.filter(g => g.severity === 'high').length,
    medium: gaps.filter(g => g.severity === 'medium').length,
    low: gaps.filter(g => g.severity === 'low').length,
  };

  const gapsByCategory = gaps.reduce((acc, gap) => {
    acc[gap.category] = (acc[gap.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryData = Object.entries(gapsByCategory).map(([name, value]) => ({
    category: name,
    count: value
  }));

  const severityData = [
    { severity: 'Critical', count: gapsBySeverity.critical, color: '#EF4444' },
    { severity: 'High', count: gapsBySeverity.high, color: '#F59E0B' },
    { severity: 'Medium', count: gapsBySeverity.medium, color: '#3B82F6' },
    { severity: 'Low', count: gapsBySeverity.low, color: '#10B981' },
  ];

  // Readiness score calculation
  const totalGaps = gaps.length;
  const completedGaps = gaps.filter(g => g.status === 'in-progress').length;
  const readinessScore = Math.round(((completedGaps / totalGaps) * 100) / 2); // Divided by 2 since most are in progress, not complete

  // Cost analysis
  const estimatedTotalCost = gaps.reduce((sum, gap) => {
    if (gap.estimatedCost) {
      const match = gap.estimatedCost.match(/\$([0-9.]+)([KM])/);
      if (match) {
        const amount = parseFloat(match[1]);
        const multiplier = match[2] === 'M' ? 1000000 : 1000;
        return sum + (amount * multiplier);
      }
    }
    return sum;
  }, 0);

  const filteredGaps = gaps.filter(gap => {
    const categoryMatch = selectedCategory === 'all' || gap.category === selectedCategory;
    const severityMatch = selectedSeverity === 'all' || gap.severity === selectedSeverity;
    return categoryMatch && severityMatch;
  });

  const categories = ['all', ...Array.from(new Set(gaps.map(g => g.category)))];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'medium': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-progress': return <Activity className="w-4 h-4 text-blue-600" />;
      case 'planned': return <Clock className="w-4 h-4 text-orange-600" />;
      case 'not-started': return <AlertCircle className="w-4 h-4 text-red-600" />;
      default: return null;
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
          <Search className="w-8 h-8 text-red-600" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
            {language === 'ar' ? 'تحليل الفجوات الشامل' : 'Comprehensive Gap Analysis'}
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {language === 'ar' 
            ? 'تحديد نقاط الضعف والمخاطر والفرص الضائعة في منصة وصل'
            : 'Identifying weaknesses, risks, and missing opportunities in Wassel\'s platform'}
        </p>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-red-500/10 to-red-600/10 rounded-xl p-6 border border-red-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
            <span className="text-3xl font-bold text-red-600">{gapsBySeverity.critical}</span>
          </div>
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Critical Gaps</div>
          <div className="text-xs text-muted-foreground mt-1">Immediate action required</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-xl p-6 border border-orange-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <TrendingDown className="w-8 h-8 text-orange-600" />
            <span className="text-3xl font-bold text-orange-600">{gapsBySeverity.high}</span>
          </div>
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">High Priority</div>
          <div className="text-xs text-muted-foreground mt-1">Address within 3-6 months</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-xl p-6 border border-purple-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-purple-600" />
            <span className="text-3xl font-bold text-purple-600">{readinessScore}%</span>
          </div>
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Launch Readiness</div>
          <div className="text-xs text-muted-foreground mt-1">Overall platform maturity</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl p-6 border border-blue-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">${(estimatedTotalCost / 1000000).toFixed(1)}M</span>
          </div>
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Est. Total Cost</div>
          <div className="text-xs text-muted-foreground mt-1">To address all gaps</div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Severity Distribution */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
        >
          <h3 className="text-xl font-bold mb-4">Gap Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={severityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="severity" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8B5CF6">
                {severityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
        >
          <h3 className="text-xl font-bold mb-4">Gaps by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="category" type="category" width={120} />
              <Tooltip />
              <Bar dataKey="count" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 self-center">Category:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800'
              )}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 self-center">Severity:</span>
          {['all', 'critical', 'high', 'medium', 'low'].map(sev => (
            <button
              key={sev}
              onClick={() => setSelectedSeverity(sev)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize',
                selectedSeverity === sev
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800'
              )}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Gap List */}
      <div className="space-y-4">
        {filteredGaps.map((gap, index) => (
          <motion.div
            key={gap.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={cn('px-3 py-1 rounded-full text-xs font-bold border', getSeverityColor(gap.severity))}>
                    {gap.severity.toUpperCase()}
                  </span>
                  <span className="text-sm text-muted-foreground">{gap.id}</span>
                  <span className="flex items-center gap-1 text-sm">
                    {getStatusIcon(gap.status)}
                    <span className="capitalize">{gap.status.replace('-', ' ')}</span>
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{gap.title}</h3>
                <p className="text-muted-foreground mb-3">{gap.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-sm font-semibold text-red-600">Impact:</span>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{gap.impact}</p>
                  </div>
                  {gap.solution && (
                    <div>
                      <span className="text-sm font-semibold text-green-600">Solution:</span>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{gap.solution}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 text-sm">
                  {gap.estimatedCost && (
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-primary" />
                      <span className="font-semibold">{gap.estimatedCost}</span>
                    </div>
                  )}
                  {gap.timeline && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{gap.timeline}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span>Priority: {gap.priority}</span>
                  </div>
                </div>

                {gap.dependencies && gap.dependencies.length > 0 && (
                  <div className="mt-3">
                    <span className="text-sm font-semibold text-orange-600">Dependencies:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {gap.dependencies.map((dep, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-orange-50 dark:bg-orange-950 text-orange-700 dark:text-orange-300 rounded">
                          {dep}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl p-6 border border-red-500/20"
      >
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          Critical Assessment
        </h3>
        <div className="space-y-3 text-gray-700 dark:text-gray-300">
          <p className="font-semibold">
            Wassel has identified <span className="text-red-600">{totalGaps} significant gaps</span> that must be addressed before full market readiness:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li><span className="font-semibold text-red-600">{gapsBySeverity.critical} Critical gaps</span> - Blocking launch or creating major liability</li>
            <li><span className="font-semibold text-orange-600">{gapsBySeverity.high} High priority gaps</span> - Severely limit competitive positioning</li>
            <li><span className="font-semibold text-blue-600">{gapsBySeverity.medium} Medium priority gaps</span> - Impact growth and scalability</li>
            <li><span className="font-semibold text-green-600">{gapsBySeverity.low} Low priority gaps</span> - Nice-to-have improvements</li>
          </ul>
          <p className="pt-3 border-t border-gray-200 dark:border-gray-700">
            <span className="font-semibold">Estimated investment required:</span> ${(estimatedTotalCost / 1000000).toFixed(1)}M over the next 12-24 months to achieve full platform maturity and market competitiveness.
          </p>
          <p>
            <span className="font-semibold">Current launch readiness: {readinessScore}%</span> - Significant work remains before platform is production-ready and can compete effectively with established players like Uber and Careem.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
