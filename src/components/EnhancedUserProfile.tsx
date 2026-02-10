import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { 
  User, 
  Star, 
  Shield, 
  Car, 
  MapPin, 
  Calendar, 
  Award,
  Edit,
  CheckCircle,
  Clock,
  TrendingUp,
  Camera,
  Phone,
  Mail,
  Save,
  X,
  Check,
  Music,
  MessageCircle,
  ThermometerSun,
  PawPrint,
  Crown,
  Trophy,
  Leaf,
  Zap,
  DollarSign,
  Gift,
  Target,
  Activity,
  BarChart3,
  Heart,
  Share2,
  Download,
  Settings,
  Lock,
  CreditCard,
  Bell,
  Globe,
  Sparkles,
  Flame
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

interface EnhancedUserProfileProps {
  userId?: string;
  isOwnProfile?: boolean;
  onNavigate?: (page: string) => void;
}

export function EnhancedUserProfile({ userId, isOwnProfile, onNavigate }: EnhancedUserProfileProps) {
  const { profile, updateProfile, user: currentUser } = useAuth();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const isOwn = isOwnProfile ?? (userId === currentUser?.id || !userId);
  
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: profile?.full_name || 'Ahmed Hassan',
    nameAr: profile?.name_ar || 'أحمد حسن',
    bio: profile?.bio || 'Experienced driver with 5+ years on the road. Always punctual and professional.',
    bioAr: profile?.bio_ar || 'سائق ذو خبرة 5+ سنوات على الطريق. دائماً دقيق ومحترف.',
    phone: profile?.phone || '+971 50 123 4567',
    email: profile?.email || currentUser?.email || 'ahmed@example.com',
  });

  // User stats and data
  const userStats = {
    subscription: 'Premium',
    subscriptionColor: 'from-amber-400 to-orange-600',
    loyaltyLevel: 'Gold',
    loyaltyPoints: 2450,
    carbonSaved: 287, // kg
    totalTrips: 147,
    rating: 4.9,
    responseRate: 98,
    acceptanceRate: 92,
    completionRate: 99,
    memberSince: 'March 2024',
    totalEarnings: 12450, // AED
    monthlyEarnings: 3200,
    lifetimeSavings: 890, // from subscriptions
  };

  const achievements = [
    { id: 1, name: { en: 'Early Bird', ar: 'الطائر المبكر' }, icon: Zap, unlocked: true, progress: 100 },
    { id: 2, name: { en: 'Road Warrior', ar: 'محارب الطريق' }, icon: Trophy, unlocked: true, progress: 100 },
    { id: 3, name: { en: 'Green Champion', ar: 'بطل البيئة' }, icon: Leaf, unlocked: false, progress: 68 },
    { id: 4, name: { en: 'Social Star', ar: 'نجم اجتماعي' }, icon: Star, unlocked: false, progress: 45 },
  ];

  const activityTimeline = [
    { 
      id: 1, 
      type: 'trip', 
      title: { en: 'Completed trip to Dubai Mall', ar: 'أكملت رحلة إلى دبي مول' },
      time: '2 hours ago',
      icon: Car,
      color: 'text-blue-500'
    },
    { 
      id: 2, 
      type: 'reward', 
      title: { en: 'Earned 50 loyalty points', ar: 'ربحت 50 نقطة ولاء' },
      time: '5 hours ago',
      icon: Gift,
      color: 'text-purple-500'
    },
    { 
      id: 3, 
      type: 'achievement', 
      title: { en: 'Unlocked "Road Warrior" badge', ar: 'فتحت شارة "محارب الطريق"' },
      time: '1 day ago',
      icon: Award,
      color: 'text-amber-500'
    },
    { 
      id: 4, 
      type: 'carbon', 
      title: { en: 'Offset 5kg CO2 this week', ar: 'عوضت 5 كجم CO2 هذا الأسبوع' },
      time: '2 days ago',
      icon: Leaf,
      color: 'text-green-500'
    },
  ];

  const quickActions = [
    { 
      id: 'subscription', 
      label: { en: 'Subscription', ar: 'الاشتراك' }, 
      icon: Crown, 
      color: 'from-amber-400 to-orange-600',
      badge: userStats.subscription
    },
    { 
      id: 'loyalty-rewards', 
      label: { en: 'Rewards', ar: 'المكافآت' }, 
      icon: Trophy, 
      color: 'from-emerald-400 to-teal-600',
      badge: `${userStats.loyaltyPoints} pts`
    },
    { 
      id: 'carbon-offset', 
      label: { en: 'Go Green', ar: 'أصبح أخضر' }, 
      icon: Leaf, 
      color: 'from-green-400 to-emerald-600',
      badge: `${userStats.carbonSaved}kg`
    },
    { 
      id: 'payment-methods-enhanced', 
      label: { en: 'Payments', ar: 'المدفوعات' }, 
      icon: CreditCard, 
      color: 'from-blue-400 to-indigo-600',
      badge: null
    },
  ];

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await updateProfile({
        full_name: formData.name,
        name_ar: formData.nameAr,
        bio: formData.bio,
        bio_ar: formData.bioAr,
        phone: formData.phone,
      });
      toast.success(isRTL ? 'تم تحديث الملف الشخصي بنجاح' : 'Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error(isRTL ? 'فشل التحديث' : 'Update failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setProfileImage(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* Hero Header with Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl"
      >
        {/* Cover Background with Gradient */}
        <div className="h-48 md:h-64 bg-gradient-to-br from-[#008080] via-teal-600 to-[#607D4B] relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          
          {/* Animated Blobs */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
        </div>

        {/* Profile Content */}
        <div className="relative z-10 px-6 pb-8 -mt-20">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
            {/* Avatar */}
            <div className="relative group">
              {/* Perfect circular profile image - no borders, pure circle */}
              <div className="w-32 h-32 md:w-40 md:h-40 aspect-square rounded-full overflow-hidden shadow-2xl bg-white dark:bg-gray-900 flex items-center justify-center">
                <img 
                  src={profileImage} 
                  alt={formData.name} 
                  className="w-full h-full object-cover"
                  style={{
                    clipPath: 'circle(50% at 50% 50%)',
                    WebkitMaskImage: '-webkit-radial-gradient(circle, white 100%, transparent 100%)',
                    maskImage: 'radial-gradient(circle, white 100%, transparent 100%)',
                  }}
                />
              </div>
              {isOwn && (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Camera className="w-10 h-10 text-white" />
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              {/* Verification Badge */}
              <div className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-3 shadow-xl">
                <CheckCircle className="w-6 h-6" />
              </div>
              {/* Level Badge */}
              <div className="absolute -top-2 -right-2 bg-gradient-to-br from-amber-400 to-orange-600 text-white rounded-full px-3 py-1 shadow-xl text-sm font-bold">
                {userStats.loyaltyLevel}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center md:justify-start gap-3">
                {formData.name}
                <Badge className="bg-amber-500 text-white border-0">
                  <Crown className="w-4 h-4 mr-1" />
                  {userStats.subscription}
                </Badge>
              </h1>
              <p className="text-white/90 text-lg mb-3" dir={isRTL ? 'rtl' : 'ltr'}>
                {isRTL ? formData.bioAr : formData.bio}
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{userStats.rating}</span>
                  <span>({userStats.totalTrips} {isRTL ? 'رحلة' : 'trips'})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {isRTL ? 'عضو منذ' : 'Member since'} {userStats.memberSince}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {isOwn && (
              <div className="flex gap-2">
                {!isEditing ? (
                  <>
                    <Button 
                      onClick={() => setIsEditing(true)} 
                      className="bg-white text-teal-600 hover:bg-white/90"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      {isRTL ? 'تعديل' : 'Edit Profile'}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-white/30 bg-white/10 backdrop-blur-xl text-white hover:bg-white/20"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      {isRTL ? 'مشاركة' : 'Share'}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      onClick={handleSave} 
                      className="bg-green-600 hover:bg-green-700"
                      disabled={isLoading}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {isLoading ? (isRTL ? 'جاري الحفظ...' : 'Saving...') : (isRTL ? 'حفظ' : 'Save')}
                    </Button>
                    <Button 
                      onClick={() => setIsEditing(false)} 
                      variant="outline"
                      className="border-white/30 bg-white/10 backdrop-blur-xl text-white hover:bg-white/20"
                    >
                      <X className="w-4 h-4 mr-2" />
                      {isRTL ? 'إلغاء' : 'Cancel'}
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Quick Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { 
            label: { en: 'Total Earnings', ar: 'إجمالي الأرباح' }, 
            value: `${userStats.totalEarnings} AED`, 
            icon: DollarSign, 
            color: 'from-green-400 to-emerald-600',
            trend: '+12%'
          },
          { 
            label: { en: 'Loyalty Points', ar: 'نقاط الولاء' }, 
            value: userStats.loyaltyPoints.toLocaleString(), 
            icon: Trophy, 
            color: 'from-amber-400 to-orange-600',
            trend: '+350'
          },
          { 
            label: { en: 'CO2 Saved', ar: 'CO2 المحفوظ' }, 
            value: `${userStats.carbonSaved}kg`, 
            icon: Leaf, 
            color: 'from-green-400 to-teal-600',
            trend: '+24kg'
          },
          { 
            label: { en: 'Completion', ar: 'الإكمال' }, 
            value: `${userStats.completionRate}%`, 
            icon: Target, 
            color: 'from-blue-400 to-indigo-600',
            trend: '+2%'
          },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{isRTL ? stat.label.ar : stat.label.en}</p>
                  <Badge variant="outline" className="mt-2 text-xs text-green-600 border-green-200">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {stat.trend}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-xl font-bold mb-4">{isRTL ? 'إجراءات سريعة' : 'Quick Actions'}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer"
                onClick={() => onNavigate?.(action.id)}
              >
                <Card className="hover:shadow-lg transition-all">
                  <CardContent className="pt-6 text-center">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mx-auto mb-3`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <p className="font-semibold mb-1">{isRTL ? action.label.ar : action.label.en}</p>
                    {action.badge && (
                      <Badge variant="outline" className="text-xs">
                        {action.badge}
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 h-12">
          <TabsTrigger value="overview">{isRTL ? 'نظرة عامة' : 'Overview'}</TabsTrigger>
          <TabsTrigger value="achievements">{isRTL ? 'الإنجازات' : 'Achievements'}</TabsTrigger>
          <TabsTrigger value="activity">{isRTL ? 'النشاط' : 'Activity'}</TabsTrigger>
          <TabsTrigger value="settings">{isRTL ? 'الإعدادات' : 'Settings'}</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                {isRTL ? 'مقاييس الأداء' : 'Performance Metrics'}
              </CardTitle>
              <CardDescription>
                {isRTL ? 'مؤشرات موثوقيتك ونجاحك' : 'Your reliability and success indicators'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: { en: 'Response Rate', ar: 'معدل الاستجابة' }, value: userStats.responseRate, color: 'bg-blue-500' },
                { label: { en: 'Acceptance Rate', ar: 'معدل القبول' }, value: userStats.acceptanceRate, color: 'bg-green-500' },
                { label: { en: 'Completion Rate', ar: 'معدل الإكمال' }, value: userStats.completionRate, color: 'bg-purple-500' },
              ].map((metric, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{isRTL ? metric.label.ar : metric.label.en}</span>
                    <span className="text-2xl font-bold">{metric.value}%</span>
                  </div>
                  <Progress value={metric.value} className="h-3" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Monthly Statistics */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{isRTL ? 'إحصائيات هذا الشهر' : 'This Month'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span className="font-medium">{isRTL ? 'الأرباح' : 'Earnings'}</span>
                  </div>
                  <span className="text-xl font-bold text-green-600">{userStats.monthlyEarnings} AED</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Car className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">{isRTL ? 'الرحلات' : 'Trips'}</span>
                  </div>
                  <span className="text-xl font-bold text-blue-600">42</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-500/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-purple-600" />
                    <span className="font-medium">{isRTL ? 'التقييمات' : 'Reviews'}</span>
                  </div>
                  <span className="text-xl font-bold text-purple-600">38</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{isRTL ? 'المدخرات من الاشتراكات' : 'Subscription Savings'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <div className="text-5xl font-bold text-green-600 mb-2">
                    {userStats.lifetimeSavings} AED
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {isRTL ? 'وفرت مع خطة بريميوم' : 'Saved with Premium plan'}
                  </p>
                  <Badge className="bg-gradient-to-r from-amber-400 to-orange-600 text-white">
                    40% {isRTL ? 'خصم على الرسوم' : 'fee discount'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                {isRTL ? 'إنجازاتك' : 'Your Achievements'}
              </CardTitle>
              <CardDescription>
                {isRTL ? 'افتح شارات جديدة من خلال استخدام وصل' : 'Unlock new badges by using Wassel'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((achievement, idx) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`p-4 rounded-lg border-2 ${
                      achievement.unlocked 
                        ? 'border-amber-500 bg-amber-500/5' 
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                        achievement.unlocked 
                          ? 'bg-gradient-to-br from-amber-400 to-orange-600' 
                          : 'bg-gray-200 dark:bg-gray-700'
                      }`}>
                        <Icon className={`w-7 h-7 ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{isRTL ? achievement.name.ar : achievement.name.en}</h3>
                          {achievement.unlocked && (
                            <Badge className="bg-amber-500 text-white">
                              <Check className="w-3 h-3 mr-1" />
                              {isRTL ? 'تم الفتح' : 'Unlocked'}
                            </Badge>
                          )}
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                        <p className="text-sm text-muted-foreground mt-2">
                          {achievement.progress}% {isRTL ? 'مكتمل' : 'Complete'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                {isRTL ? 'النشاط الأخير' : 'Recent Activity'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activityTimeline.map((activity, idx) => {
                  const Icon = activity.icon;
                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-4 pb-4 border-b last:border-b-0"
                    >
                      <div className={`w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center ${activity.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{isRTL ? activity.title.ar : activity.title.en}</p>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          {isEditing ? (
            <Card>
              <CardHeader>
                <CardTitle>{isRTL ? 'تعديل الملف الشخصي' : 'Edit Profile'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>{isRTL ? 'الاسم الكامل' : 'Full Name'}</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>{isRTL ? 'الاسم بالعربية' : 'Name in Arabic'}</Label>
                    <Input
                      value={formData.nameAr}
                      onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                      dir="rtl"
                    />
                  </div>
                  <div>
                    <Label>{isRTL ? 'رقم الهاتف' : 'Phone Number'}</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>{isRTL ? 'البريد الإلكتروني' : 'Email'}</Label>
                    <Input value={formData.email} disabled className="opacity-70" />
                  </div>
                </div>
                <div>
                  <Label>{isRTL ? 'النبذة' : 'Bio'}</Label>
                  <Textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={3}
                  />
                </div>
                <div>
                  <Label>{isRTL ? 'النبذة بالعربية' : 'Bio in Arabic'}</Label>
                  <Textarea
                    value={formData.bioAr}
                    onChange={(e) => setFormData({ ...formData, bioAr: e.target.value })}
                    rows={3}
                    dir="rtl"
                  />
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    {isRTL ? 'الإعدادات العامة' : 'General Settings'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { icon: Bell, label: { en: 'Push Notifications', ar: 'الإشعارات الفورية' }, value: true },
                    { icon: Mail, label: { en: 'Email Notifications', ar: 'إشعارات البريد' }, value: true },
                    { icon: Lock, label: { en: 'Two-Factor Auth', ar: 'المصادقة الثنائية' }, value: false },
                    { icon: Globe, label: { en: 'Location Services', ar: 'خدمات الموقع' }, value: true },
                  ].map((setting, idx) => {
                    const Icon = setting.icon;
                    return (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-muted-foreground" />
                          <span className="font-medium">{isRTL ? setting.label.ar : setting.label.en}</span>
                        </div>
                        <Switch checked={setting.value} />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{isRTL ? 'إدارة الحساب' : 'Account Management'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    {isRTL ? 'تصدير البيانات' : 'Export Data'}
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                    <X className="w-4 h-4 mr-2" />
                    {isRTL ? 'حذف الحساب' : 'Delete Account'}
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}