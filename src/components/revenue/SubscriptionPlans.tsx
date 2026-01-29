import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Check, Crown, Zap, Star, Shield, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';

export function SubscriptionPlans() {
  const { t, language } = useLanguage();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const isRTL = language === 'ar';

  const plans = [
    {
      id: 'free',
      name: { en: 'Free', ar: 'مجاني' },
      price: { en: '$0', ar: '0 ر.س' },
      period: { en: '/month', ar: '/شهر' },
      icon: Star,
      color: 'from-gray-400 to-gray-600',
      features: [
        { en: 'Basic ride booking', ar: 'حجز الرحلات الأساسي' },
        { en: '5% platform fee', ar: 'رسوم المنصة 5%' },
        { en: 'Standard support', ar: 'الدعم القياسي' },
        { en: 'Basic safety features', ar: 'ميزات الأمان الأساسية' },
      ],
      popular: false,
    },
    {
      id: 'premium',
      name: { en: 'Premium', ar: 'بريميوم' },
      price: { en: '$9.99', ar: '37.50 ر.س' },
      period: { en: '/month', ar: '/شهر' },
      icon: Crown,
      color: 'from-amber-400 to-orange-600',
      features: [
        { en: 'Priority booking', ar: 'حجز ذو أولوية' },
        { en: '3% platform fee (save 40%)', ar: 'رسوم المنصة 3% (وفر 40%)' },
        { en: '24/7 priority support', ar: 'دعم ذو أولوية 24/7' },
        { en: 'Premium safety features', ar: 'ميزات الأمان المتقدمة' },
        { en: 'Free ride cancellations', ar: 'إلغاء مجاني للرحلات' },
        { en: 'Exclusive driver matching', ar: 'مطابقة حصرية للسائقين' },
        { en: 'Carbon offset included', ar: 'تعويض الكربون مشمول' },
      ],
      popular: true,
      savings: { en: 'Save $50/year', ar: 'وفر 187 ر.س/سنة' },
    },
    {
      id: 'business',
      name: { en: 'Business', ar: 'الأعمال' },
      price: { en: '$29.99', ar: '112.50 ر.س' },
      period: { en: '/month', ar: '/شهر' },
      icon: TrendingUp,
      color: 'from-blue-400 to-indigo-600',
      features: [
        { en: 'All Premium features', ar: 'جميع ميزات بريميوم' },
        { en: '2% platform fee (save 60%)', ar: 'رسوم المنصة 2% (وفر 60%)' },
        { en: 'Unlimited team members', ar: 'أعضاء فريق غير محدودين' },
        { en: 'Expense management', ar: 'إدارة المصروفات' },
        { en: 'Corporate analytics', ar: 'تحليلات الشركات' },
        { en: 'API access', ar: 'الوصول إلى API' },
        { en: 'Dedicated account manager', ar: 'مدير حساب مخصص' },
        { en: 'Custom invoicing', ar: 'فواتير مخصصة' },
      ],
      popular: false,
      savings: { en: 'Save $200/year', ar: 'وفر 750 ر.س/سنة' },
    },
    {
      id: 'family',
      name: { en: 'Family', ar: 'العائلة' },
      price: { en: '$19.99', ar: '75 ر.س' },
      period: { en: '/month', ar: '/شهر' },
      icon: Shield,
      color: 'from-emerald-400 to-teal-600',
      features: [
        { en: 'All Premium features', ar: 'جميع ميزات بريميوم' },
        { en: 'Up to 5 family members', ar: 'حتى 5 أفراد من العائلة' },
        { en: 'Shared payment methods', ar: 'طرق دفع مشتركة' },
        { en: 'Family safety tracking', ar: 'تتبع أمان العائلة' },
        { en: 'Kids mode with parental controls', ar: 'وضع الأطفال مع الرقابة الأبوية' },
        { en: 'School transport priority', ar: 'أولوية النقل المدرسي' },
      ],
      popular: false,
      savings: { en: 'Save $120/year', ar: 'وفر 450 ر.س/سنة' },
    },
  ];

  const handleSubscribe = async (planId: string) => {
    setLoading(true);
    setSelectedPlan(planId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const plan = plans.find(p => p.id === planId);
      toast.success(
        isRTL 
          ? `تم الاشتراك في خطة ${plan?.name.ar} بنجاح!` 
          : `Successfully subscribed to ${plan?.name.en}!`
      );
    } catch (error) {
      toast.error(
        isRTL 
          ? 'فشل الاشتراك. يرجى المحاولة مرة أخرى.' 
          : 'Subscription failed. Please try again.'
      );
    } finally {
      setLoading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            {isRTL ? 'اختر خطتك المثالية' : 'Choose Your Perfect Plan'}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {isRTL 
              ? 'وفر المال واستمتع بميزات حصرية مع خطط الاشتراك لدينا' 
              : 'Save money and enjoy exclusive features with our subscription plans'}
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Card className={`h-full flex flex-col relative overflow-hidden ${
                  plan.popular ? 'border-2 border-primary shadow-xl scale-105' : ''
                }`}>
                  {plan.popular && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-gradient-to-r from-primary to-purple-600">
                        <Zap className="w-3 h-3 mr-1" />
                        {isRTL ? 'الأكثر شعبية' : 'Most Popular'}
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">
                      {isRTL ? plan.name.ar : plan.name.en}
                    </CardTitle>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">
                        {isRTL ? plan.price.ar : plan.price.en}
                      </span>
                      <span className="text-muted-foreground">
                        {isRTL ? plan.period.ar : plan.period.en}
                      </span>
                    </div>
                    {plan.savings && (
                      <Badge variant="outline" className="w-fit mt-2">
                        {isRTL ? plan.savings.ar : plan.savings.en}
                      </Badge>
                    )}
                  </CardHeader>

                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">
                            {isRTL ? feature.ar : feature.en}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter>
                    <Button
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={loading}
                      className={`w-full ${plan.popular ? 'bg-gradient-to-r from-primary to-purple-600' : ''}`}
                      variant={plan.popular ? 'default' : 'outline'}
                    >
                      {loading && selectedPlan === plan.id ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                          />
                          {isRTL ? 'جاري المعالجة...' : 'Processing...'}
                        </>
                      ) : (
                        isRTL ? 'اشترك الآن' : 'Subscribe Now'
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold mb-4">
            {isRTL ? 'لماذا الترقية؟' : 'Why Upgrade?'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">40-60%</div>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'توفير في رسوم المنصة' : 'Platform fee savings'}
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'دعم ذو أولوية' : 'Priority support'}
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100+</div>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'ميزات حصرية' : 'Exclusive features'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
