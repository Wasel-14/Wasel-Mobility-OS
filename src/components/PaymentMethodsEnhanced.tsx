/**
 * Enhanced Payment Methods with Tabby & Tamara BNPL
 * 
 * Comprehensive payment management including:
 * - Credit/Debit Cards (Stripe)
 * - Digital Wallets (Apple Pay, Google Pay)
 * - BNPL: Tabby (4 interest-free payments)
 * - BNPL: Tamara (Pay in 3, Pay in 30 days)
 * - Wassel Wallet
 */

import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  CreditCard, 
  Plus, 
  Trash2, 
  Star, 
  Wallet,
  Smartphone,
  Calendar,
  Shield,
  CheckCircle,
  Clock,
  DollarSign,
  Info,
  ChevronRight,
  Sparkles,
  Zap,
  Gift,
  TrendingDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'bnpl' | 'digital_wallet';
  provider?: 'stripe' | 'tabby' | 'tamara' | 'apple_pay' | 'google_pay' | 'wassel';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  holderName?: string;
  email?: string;
}

export function PaymentMethodsEnhanced() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    loadPaymentMethods();
  }, []);

  const loadPaymentMethods = async () => {
    setLoading(true);
    
    // Mock data with Tabby and Tamara
    const mockMethods: PaymentMethod[] = [
      {
        id: '1',
        type: 'card',
        provider: 'stripe',
        brand: 'Visa',
        last4: '4242',
        expiryMonth: 12,
        expiryYear: 2025,
        isDefault: true,
        holderName: 'Ahmed Hassan',
      },
      {
        id: '2',
        type: 'bnpl',
        provider: 'tabby',
        isDefault: false,
        email: 'ahmed@example.com',
      },
      {
        id: '3',
        type: 'bnpl',
        provider: 'tamara',
        isDefault: false,
        email: 'ahmed@example.com',
      },
      {
        id: '4',
        type: 'digital_wallet',
        provider: 'apple_pay',
        isDefault: false,
        holderName: 'Apple Pay',
      },
      {
        id: '5',
        type: 'wallet',
        provider: 'wassel',
        isDefault: false,
        holderName: 'Wassel Wallet',
      },
    ];

    setPaymentMethods(mockMethods);
    setLoading(false);
  };

  const handleSetDefault = async (methodId: string) => {
    setPaymentMethods(methods =>
      methods.map(m => ({ ...m, isDefault: m.id === methodId }))
    );
    toast.success(isRTL ? 'تم تحديث طريقة الدفع الافتراضية' : 'Default payment method updated');
  };

  const handleDelete = async (methodId: string) => {
    const confirmed = window.confirm(
      isRTL 
        ? 'هل أنت متأكد من إزالة طريقة الدفع هذه؟'
        : 'Are you sure you want to remove this payment method?'
    );
    if (!confirmed) return;

    setPaymentMethods(methods => methods.filter(m => m.id !== methodId));
    toast.success(isRTL ? 'تمت إزالة طريقة الدفع' : 'Payment method removed');
  };

  const handleAddTabby = () => {
    toast.info(isRTL ? 'سيتم توجيهك إلى Tabby...' : 'Redirecting to Tabby...');
    // In production: window.location.href = tabbyCheckoutUrl;
  };

  const handleAddTamara = () => {
    toast.info(isRTL ? 'سيتم توجيهك إلى Tamara...' : 'Redirecting to Tamara...');
    // In production: window.location.href = tamaraCheckoutUrl;
  };

  const renderPaymentMethodCard = (method: PaymentMethod) => {
    const isTabby = method.provider === 'tabby';
    const isTamara = method.provider === 'tamara';
    const isApplePay = method.provider === 'apple_pay';
    const isGooglePay = method.provider === 'google_pay';
    const isWasselWallet = method.provider === 'wassel';

    return (
      <motion.div
        key={method.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <Card className={`hover:shadow-lg transition-all ${method.isDefault ? 'border-2 border-primary' : ''}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  isTabby ? 'bg-[#3EFFC4]/10' :
                  isTamara ? 'bg-[#00BF6F]/10' :
                  isApplePay ? 'bg-black dark:bg-white' :
                  isGooglePay ? 'bg-gradient-to-r from-blue-500 to-green-500' :
                  isWasselWallet ? 'bg-gradient-to-br from-[#008080] to-teal-600' :
                  'bg-gray-100 dark:bg-gray-800'
                }`}>
                  {isTabby ? (
                    <span className="text-2xl font-bold text-[#3EFFC4]">T</span>
                  ) : isTamara ? (
                    <span className="text-2xl font-bold text-[#00BF6F]">ت</span>
                  ) : isApplePay ? (
                    <Smartphone className={`w-7 h-7 ${language === 'ar' ? 'text-black' : 'text-white dark:text-black'}`} />
                  ) : isGooglePay ? (
                    <Wallet className="w-7 h-7 text-white" />
                  ) : isWasselWallet ? (
                    <Wallet className="w-7 h-7 text-white" />
                  ) : (
                    <CreditCard className="w-7 h-7 text-gray-600" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-lg">
                      {isTabby && 'Tabby'}
                      {isTamara && 'Tamara'}
                      {isApplePay && 'Apple Pay'}
                      {isGooglePay && 'Google Pay'}
                      {isWasselWallet && (isRTL ? 'محفظة وصل' : 'Wassel Wallet')}
                      {method.type === 'card' && `${method.brand} •••• ${method.last4}`}
                    </span>
                    {method.isDefault && (
                      <Badge className="bg-primary text-white">
                        <Star className="w-3 h-3 mr-1" />
                        {isRTL ? 'افتراضي' : 'Default'}
                      </Badge>
                    )}
                  </div>

                  {/* Subtitle */}
                  <p className="text-sm text-muted-foreground">
                    {isTabby && (isRTL ? 'ادفع على 4 دفعات بدون فوائد' : 'Pay in 4 interest-free payments')}
                    {isTamara && (isRTL ? 'ادفع على 3 دفعات أو خلال 30 يوم' : 'Pay in 3 or Pay in 30 days')}
                    {isApplePay && (isRTL ? 'الدفع السريع من أبل' : 'Fast and secure Apple payments')}
                    {isGooglePay && (isRTL ? 'الدفع السريع من جوجل' : 'Fast and secure Google payments')}
                    {isWasselWallet && (isRTL ? 'رصيدك في وصل' : 'Your Wassel balance')}
                    {method.type === 'card' && `${isRTL ? 'تنتهي' : 'Expires'} ${method.expiryMonth}/${method.expiryYear}`}
                  </p>

                  {/* Additional Info */}
                  {(isTabby || isTamara) && method.email && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {method.email}
                    </p>
                  )}
                  {method.holderName && !isTabby && !isTamara && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {method.holderName}
                    </p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {!method.isDefault && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSetDefault(method.id)}
                  >
                    {isRTL ? 'تعيين كافتراضي' : 'Set Default'}
                  </Button>
                )}
                {method.type !== 'wallet' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(method.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008080] to-teal-600 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            {isRTL ? 'طرق الدفع' : 'Payment Methods'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isRTL ? 'إدارة طرق الدفع المحفوظة لديك' : 'Manage your saved payment methods'}
          </p>
        </div>
      </motion.div>

      {/* BNPL Promotional Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">
                  {isRTL ? '🎉 اشتر الآن وادفع لاحقاً!' : '🎉 Buy Now, Pay Later!'}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {isRTL 
                    ? 'قسّط رحلاتك بدون فوائد مع Tabby و Tamara. دفعات مرنة تناسب ميزانيتك.'
                    : 'Split your rides into interest-free payments with Tabby & Tamara. Flexible payments that fit your budget.'
                  }
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-white/50">
                    <TrendingDown className="w-3 h-3 mr-1" />
                    {isRTL ? 'بدون فوائد' : '0% Interest'}
                  </Badge>
                  <Badge variant="outline" className="bg-white/50">
                    <Clock className="w-3 h-3 mr-1" />
                    {isRTL ? 'موافقة فورية' : 'Instant Approval'}
                  </Badge>
                  <Badge variant="outline" className="bg-white/50">
                    <Shield className="w-3 h-3 mr-1" />
                    {isRTL ? 'آمن 100%' : '100% Secure'}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">{isRTL ? 'الكل' : 'All'}</TabsTrigger>
          <TabsTrigger value="cards">{isRTL ? 'البطاقات' : 'Cards'}</TabsTrigger>
          <TabsTrigger value="bnpl">{isRTL ? 'ادفع لاحقاً' : 'BNPL'}</TabsTrigger>
          <TabsTrigger value="wallets">{isRTL ? 'المحافظ' : 'Wallets'}</TabsTrigger>
        </TabsList>

        {/* All Methods Tab */}
        <TabsContent value="all" className="space-y-4">
          {/* Current Methods */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">
              {isRTL ? 'طرق الدفع المحفوظة' : 'Saved Payment Methods'}
            </h2>
            {paymentMethods.map(renderPaymentMethodCard)}
          </div>

          {/* Add New Section */}
          <div className="space-y-3 pt-6 border-t">
            <h2 className="text-lg font-semibold">
              {isRTL ? 'إضافة طريقة دفع جديدة' : 'Add New Payment Method'}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {/* Add Tabby */}
              <Card className="hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-[#3EFFC4]" onClick={handleAddTabby}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#3EFFC4]/10 flex items-center justify-center">
                      <span className="text-3xl font-bold text-[#3EFFC4]">T</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold">Tabby</h3>
                        <Badge className="bg-[#3EFFC4] text-black text-xs">
                          {isRTL ? 'شائع' : 'Popular'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {isRTL ? 'قسّم مشترياتك على 4 دفعات' : 'Split your purchases into 4 payments'}
                      </p>
                      <ul className="text-xs space-y-1 text-muted-foreground">
                        <li>✓ {isRTL ? 'بدون فوائد أو رسوم خفية' : '0% interest, no hidden fees'}</li>
                        <li>✓ {isRTL ? 'موافقة فورية' : 'Instant approval'}</li>
                        <li>✓ {isRTL ? 'ادفع كل أسبوعين' : 'Pay every 2 weeks'}</li>
                      </ul>
                      <div className="flex items-center gap-1 text-primary font-medium mt-3 text-sm">
                        {isRTL ? 'إضافة Tabby' : 'Add Tabby'}
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Add Tamara */}
              <Card className="hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-[#00BF6F]" onClick={handleAddTamara}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#00BF6F]/10 flex items-center justify-center">
                      <span className="text-3xl font-bold text-[#00BF6F]">ت</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold">Tamara</h3>
                        <Badge className="bg-[#00BF6F] text-white text-xs">
                          {isRTL ? 'مرن' : 'Flexible'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {isRTL ? 'ادفع على 3 دفعات أو خلال 30 يوم' : 'Pay in 3 or within 30 days'}
                      </p>
                      <ul className="text-xs space-y-1 text-muted-foreground">
                        <li>✓ {isRTL ? 'خطط دفع مرنة' : 'Flexible payment plans'}</li>
                        <li>✓ {isRTL ? 'موافقة سريعة' : 'Fast approval'}</li>
                        <li>✓ {isRTL ? 'أشتر الآن، ادفع لاحقاً' : 'Shop now, pay later'}</li>
                      </ul>
                      <div className="flex items-center gap-1 text-primary font-medium mt-3 text-sm">
                        {isRTL ? 'إضافة Tamara' : 'Add Tamara'}
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Cards Tab */}
        <TabsContent value="cards" className="space-y-3">
          {paymentMethods
            .filter(m => m.type === 'card')
            .map(renderPaymentMethodCard)}
          
          <Card className="border-2 border-dashed hover:border-primary transition-all cursor-pointer">
            <CardContent className="py-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-primary" />
              </div>
              <p className="font-semibold mb-1">
                {isRTL ? 'إضافة بطاقة جديدة' : 'Add New Card'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'Visa, Mastercard, Amex' : 'Visa, Mastercard, Amex'}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* BNPL Tab */}
        <TabsContent value="bnpl" className="space-y-4">
          {/* Saved BNPL Methods */}
          <div className="space-y-3">
            {paymentMethods
              .filter(m => m.type === 'bnpl')
              .map(renderPaymentMethodCard)}
          </div>

          {/* How BNPL Works */}
          <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                {isRTL ? 'كيف يعمل الدفع اللاحق؟' : 'How does BNPL work?'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="text-2xl">T</span> Tabby
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'ادفع 25% عند الشراء' : 'Pay 25% at checkout'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'باقي المبلغ على 3 دفعات' : 'Remaining amount in 3 payments'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'كل دفعة بعد أسبوعين' : 'Every 2 weeks'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'بدون فوائد على الإطلاق' : 'Zero interest ever'}</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="text-2xl">ت</span> Tamara
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'خيار 1: ادفع على 3 دفعات' : 'Option 1: Pay in 3 installments'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'خيار 2: ادفع خلال 30 يوم' : 'Option 2: Pay within 30 days'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'موافقة فورية' : 'Instant approval'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>{isRTL ? 'لا توجد رسوم إضافية' : 'No extra fees'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Add BNPL */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="hover:shadow-lg transition-all cursor-pointer" onClick={handleAddTabby}>
              <CardContent className="pt-6 text-center">
                <div className="w-20 h-20 rounded-2xl bg-[#3EFFC4]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-bold text-[#3EFFC4]">T</span>
                </div>
                <h3 className="font-bold mb-2">Tabby</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {isRTL ? '4 دفعات بدون فوائد' : '4 interest-free payments'}
                </p>
                <Button className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  {isRTL ? 'إضافة Tabby' : 'Add Tabby'}
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all cursor-pointer" onClick={handleAddTamara}>
              <CardContent className="pt-6 text-center">
                <div className="w-20 h-20 rounded-2xl bg-[#00BF6F]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-bold text-[#00BF6F]">ت</span>
                </div>
                <h3 className="font-bold mb-2">Tamara</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {isRTL ? 'ادفع على 3 أو خلال 30 يوم' : 'Pay in 3 or in 30 days'}
                </p>
                <Button className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  {isRTL ? 'إضافة Tamara' : 'Add Tamara'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Wallets Tab */}
        <TabsContent value="wallets" className="space-y-3">
          {paymentMethods
            .filter(m => m.type === 'wallet' || m.type === 'digital_wallet')
            .map(renderPaymentMethodCard)}
          
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-2 border-dashed hover:border-primary transition-all cursor-pointer">
              <CardContent className="py-6 text-center">
                <Smartphone className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="font-semibold text-sm">Apple Pay</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-dashed hover:border-primary transition-all cursor-pointer">
              <CardContent className="py-6 text-center">
                <Wallet className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="font-semibold text-sm">Google Pay</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-dashed hover:border-primary transition-all cursor-pointer">
              <CardContent className="py-6 text-center">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="font-semibold text-sm">PayPal</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Security Info */}
      <Card className="bg-green-50 dark:bg-green-950 border-green-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">
                {isRTL ? 'معالجة دفع آمنة' : 'Secure Payment Processing'}
              </h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• {isRTL ? 'جميع المدفوعات تتم بشكل آمن' : 'All payments processed securely'}</li>
                <li>• {isRTL ? 'تفاصيل البطاقة مشفرة ولا يتم تخزينها' : 'Card details encrypted and never stored'}</li>
                <li>• {isRTL ? 'متوافق مع PCI DSS' : 'PCI DSS compliant'}</li>
                <li>• {isRTL ? 'مصادقة 3D Secure للأمان الإضافي' : '3D Secure authentication for added security'}</li>
                <li>• {isRTL ? 'استرداد فوري إلى طريقة الدفع الأصلية' : 'Instant refunds to original payment method'}</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
