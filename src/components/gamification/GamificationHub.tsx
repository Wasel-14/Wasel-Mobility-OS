import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, Award, Target, Zap, Star, Crown, Medal, 
  TrendingUp, Users, Gift, Flame, CheckCircle2, Lock,
  Calendar, MapPin, DollarSign, Heart, Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { useLanguage } from '../../contexts/LanguageContext';

interface Achievement {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  icon: any;
  color: string;
  points: number;
  progress: number;
  total: number;
  unlocked: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  points: number;
  trips: number;
  badge: string;
  trend: 'up' | 'down' | 'same';
}

interface Challenge {
  id: string;
  title: string;
  titleAr: string;
  reward: string;
  progress: number;
  total: number;
  expiresIn: string;
  type: 'daily' | 'weekly' | 'monthly';
}

export function GamificationHub() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [activeTab, setActiveTab] = useState<'achievements' | 'leaderboard' | 'challenges' | 'rewards'>('achievements');

  const userStats = {
    totalPoints: 12450,
    level: 28,
    levelProgress: 65,
    rank: 142,
    totalRank: 50000,
    streak: 15,
    badges: 24,
    tier: 'Gold',
  };

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'Early Bird',
      titleAr: 'الطير المبكر',
      description: 'Take 50 rides before 7 AM',
      descriptionAr: 'خذ 50 رحلة قبل الساعة 7 صباحاً',
      icon: Calendar,
      color: 'from-yellow-400 to-orange-500',
      points: 500,
      progress: 42,
      total: 50,
      unlocked: false,
      rarity: 'rare'
    },
    {
      id: '2',
      title: 'Explorer',
      titleAr: 'المستكشف',
      description: 'Visit 100 different locations',
      descriptionAr: 'زيارة 100 موقع مختلف',
      icon: MapPin,
      color: 'from-blue-400 to-purple-500',
      points: 750,
      progress: 100,
      total: 100,
      unlocked: true,
      rarity: 'epic'
    },
    {
      id: '3',
      title: 'Eco Warrior',
      titleAr: 'محارب البيئة',
      description: 'Save 500kg of CO2',
      descriptionAr: 'وفّر 500 كجم من ثاني أكسيد الكربون',
      icon: Heart,
      color: 'from-green-400 to-emerald-500',
      points: 1000,
      progress: 287,
      total: 500,
      unlocked: false,
      rarity: 'epic'
    },
    {
      id: '4',
      title: 'Streak Master',
      titleAr: 'سيد السلسلة',
      description: 'Use Wassel for 30 consecutive days',
      descriptionAr: 'استخدم وصل لمدة 30 يوماً متتالياً',
      icon: Flame,
      color: 'from-red-400 to-orange-500',
      points: 1500,
      progress: 15,
      total: 30,
      unlocked: false,
      rarity: 'legendary'
    },
    {
      id: '5',
      title: 'Big Spender',
      titleAr: 'المنفق الكبير',
      description: 'Spend SAR 10,000 on rides',
      descriptionAr: 'أنفق 10,000 ريال على الرحلات',
      icon: DollarSign,
      color: 'from-purple-400 to-pink-500',
      points: 2000,
      progress: 7800,
      total: 10000,
      unlocked: false,
      rarity: 'legendary'
    },
    {
      id: '6',
      title: 'Social Butterfly',
      titleAr: 'الاجتماعي',
      description: 'Refer 25 friends',
      descriptionAr: 'دعوة 25 صديقاً',
      icon: Users,
      color: 'from-cyan-400 to-blue-500',
      points: 2500,
      progress: 18,
      total: 25,
      unlocked: false,
      rarity: 'epic'
    },
    {
      id: '7',
      title: 'Perfect Rating',
      titleAr: 'التقييم المثالي',
      description: 'Maintain 5.0 rating for 100 trips',
      descriptionAr: 'حافظ على تقييم 5.0 لمدة 100 رحلة',
      icon: Star,
      color: 'from-yellow-400 to-orange-500',
      points: 3000,
      progress: 100,
      total: 100,
      unlocked: true,
      rarity: 'legendary'
    },
    {
      id: '8',
      title: 'Night Owl',
      titleAr: 'بومة الليل',
      description: 'Take 50 rides after 10 PM',
      descriptionAr: 'خذ 50 رحلة بعد الساعة 10 مساءً',
      icon: Trophy,
      color: 'from-indigo-400 to-purple-500',
      points: 750,
      progress: 35,
      total: 50,
      unlocked: false,
      rarity: 'rare'
    },
  ];

  const leaderboard: LeaderboardEntry[] = [
    { rank: 1, name: 'Ahmed Al-Saudi', avatar: '👑', points: 45250, trips: 892, badge: 'Platinum', trend: 'up' },
    { rank: 2, name: 'Sarah Johnson', avatar: '🌟', points: 42180, trips: 856, badge: 'Platinum', trend: 'same' },
    { rank: 3, name: 'Mohammed Ali', avatar: '⚡', points: 39540, trips: 781, badge: 'Gold', trend: 'up' },
    { rank: 4, name: 'Fatima Hassan', avatar: '💎', points: 36890, trips: 745, badge: 'Gold', trend: 'down' },
    { rank: 5, name: 'John Smith', avatar: '🏆', points: 34210, trips: 698, badge: 'Gold', trend: 'up' },
    { rank: 142, name: 'You', avatar: '😊', points: 12450, trips: 245, badge: 'Gold', trend: 'up' },
  ];

  const challenges: Challenge[] = [
    {
      id: '1',
      title: 'Weekend Warrior',
      titleAr: 'محارب نهاية الأسبوع',
      reward: '500 Points',
      progress: 3,
      total: 5,
      expiresIn: '2 days',
      type: 'weekly'
    },
    {
      id: '2',
      title: 'Morning Commuter',
      titleAr: 'متنقل الصباح',
      reward: '200 Points',
      progress: 4,
      total: 5,
      expiresIn: '8 hours',
      type: 'daily'
    },
    {
      id: '3',
      title: 'Green Month',
      titleAr: 'شهر أخضر',
      reward: '1000 Points + Badge',
      progress: 12,
      total: 30,
      expiresIn: '18 days',
      type: 'monthly'
    },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'text-yellow-600 bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'epic':
        return 'text-purple-600 bg-gradient-to-r from-purple-400 to-pink-500';
      case 'rare':
        return 'text-blue-600 bg-gradient-to-r from-blue-400 to-cyan-500';
      default:
        return 'text-gray-600 bg-gradient-to-r from-gray-400 to-gray-500';
    }
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return '↗';
    if (trend === 'down') return '↘';
    return '→';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900 dark:to-pink-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {isRTL ? 'مركز الإنجازات' : 'Gamification Hub'}
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {isRTL 
              ? 'اكسب النقاط، افتح الشارات، وتنافس مع أصدقائك'
              : 'Earn points, unlock badges, and compete with friends'}
          </p>
        </motion.div>

        {/* User Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm">{isRTL ? 'المستوى' : 'Level'}</p>
                    <p className="text-4xl font-bold">{userStats.level}</p>
                  </div>
                  <Crown className="w-10 h-10 opacity-80" />
                </div>
                <Progress value={userStats.levelProgress} className="mt-3 bg-purple-400" />
                <p className="text-xs text-purple-100 mt-1">{userStats.levelProgress}% {isRTL ? 'إلى المستوى 29' : 'to Level 29'}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{isRTL ? 'النقاط' : 'Points'}</p>
                    <p className="text-3xl font-bold text-orange-600">{userStats.totalPoints.toLocaleString()}</p>
                  </div>
                  <Star className="w-10 h-10 text-orange-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{isRTL ? 'الترتيب' : 'Rank'}</p>
                    <p className="text-3xl font-bold text-blue-600">#{userStats.rank}</p>
                  </div>
                  <TrendingUp className="w-10 h-10 text-blue-400" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {isRTL ? `من ${userStats.totalRank.toLocaleString()}` : `of ${userStats.totalRank.toLocaleString()}`}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{isRTL ? 'السلسلة' : 'Streak'}</p>
                    <p className="text-3xl font-bold text-red-600">{userStats.streak}</p>
                  </div>
                  <Flame className="w-10 h-10 text-red-400" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{isRTL ? 'أيام متتالية' : 'days'}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-white dark:bg-gray-800 p-1.5 rounded-xl shadow-sm overflow-x-auto">
          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'achievements'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Award className="w-4 h-4" />
              <span>{isRTL ? 'الإنجازات' : 'Achievements'}</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'leaderboard'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Trophy className="w-4 h-4" />
              <span>{isRTL ? 'المتصدرين' : 'Leaderboard'}</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'challenges'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Target className="w-4 h-4" />
              <span>{isRTL ? 'التحديات' : 'Challenges'}</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'rewards'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Gift className="w-4 h-4" />
              <span>{isRTL ? 'المكافآت' : 'Rewards'}</span>
            </div>
          </button>
        </div>

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`${achievement.unlocked ? 'border-2 border-yellow-400' : 'opacity-75'}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-3 bg-gradient-to-br ${achievement.color} rounded-xl ${achievement.unlocked ? '' : 'grayscale'}`}>
                          {achievement.unlocked ? (
                            <achievement.icon className="w-6 h-6 text-white" />
                          ) : (
                            <Lock className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {isRTL ? achievement.titleAr : achievement.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {isRTL ? achievement.descriptionAr : achievement.description}
                          </p>
                        </div>
                      </div>
                      <Badge className={getRarityColor(achievement.rarity) + ' text-white'}>
                        {achievement.rarity}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {isRTL ? 'التقدم' : 'Progress'}
                        </span>
                        <span className="font-semibold">
                          {achievement.progress}/{achievement.total}
                        </span>
                      </div>
                      <Progress value={(achievement.progress / achievement.total) * 100} />
                      
                      {achievement.unlocked ? (
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 text-green-600">
                            <CheckCircle2 className="w-5 h-5" />
                            <span className="font-semibold">{isRTL ? 'مكتمل!' : 'Unlocked!'}</span>
                          </div>
                          <div className="flex items-center gap-1 text-orange-600 font-bold">
                            <Star className="w-4 h-4" />
                            <span>+{achievement.points}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-right text-sm text-muted-foreground pt-2">
                          {isRTL ? 'المكافأة:' : 'Reward:'} <span className="font-semibold text-orange-600">+{achievement.points} {isRTL ? 'نقاط' : 'points'}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {leaderboard.map((entry, index) => (
              <motion.div
                key={entry.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={entry.name === 'You' ? 'border-2 border-purple-400 bg-purple-50 dark:bg-purple-900/20' : ''}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-xl ${
                        entry.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' :
                        entry.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                        entry.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
                        'bg-gray-100 dark:bg-gray-800 text-gray-600'
                      }`}>
                        {entry.rank <= 3 ? <Medal className="w-6 h-6" /> : `#${entry.rank}`}
                      </div>

                      <div className="text-3xl">{entry.avatar}</div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{entry.name}</h3>
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                            {entry.badge}
                          </Badge>
                          <span className="text-lg">{getTrendIcon(entry.trend)}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {entry.trips} {isRTL ? 'رحلة' : 'trips'}
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-1 text-orange-600 font-bold text-xl">
                          <Star className="w-5 h-5" />
                          <span>{entry.points.toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{isRTL ? 'نقاط' : 'points'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Challenges Tab */}
        {activeTab === 'challenges' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {challenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">
                            {isRTL ? challenge.titleAr : challenge.title}
                          </h3>
                          <Badge className={
                            challenge.type === 'daily' ? 'bg-blue-100 text-blue-700' :
                            challenge.type === 'weekly' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }>
                            {challenge.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {isRTL ? 'المكافأة:' : 'Reward:'} <span className="font-semibold text-green-600">{challenge.reward}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{isRTL ? 'ينتهي في' : 'Expires in'}</p>
                        <p className="font-semibold text-red-600">{challenge.expiresIn}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{isRTL ? 'التقدم' : 'Progress'}</span>
                        <span className="font-semibold">{challenge.progress}/{challenge.total}</span>
                      </div>
                      <Progress value={(challenge.progress / challenge.total) * 100} />
                      
                      <Button className="w-full mt-4" variant={challenge.progress === challenge.total ? 'default' : 'outline'}>
                        {challenge.progress === challenge.total 
                          ? (isRTL ? 'المطالبة بالمكافأة' : 'Claim Reward')
                          : (isRTL ? 'متابعة' : 'Continue')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Rewards Tab */}
        {activeTab === 'rewards' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border-orange-200">
              <CardContent className="pt-6">
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center gap-2">
                    <Star className="w-8 h-8 text-orange-500" />
                    <h2 className="text-3xl font-bold">{userStats.totalPoints.toLocaleString()}</h2>
                  </div>
                  <p className="text-muted-foreground">
                    {isRTL ? 'نقاطك المتاحة' : 'Available Points'}
                  </p>
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-600">
                    <Gift className="w-4 h-4 mr-2" />
                    {isRTL ? 'استبدال النقاط' : 'Redeem Points'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Free Ride', titleAr: 'رحلة مجانية', cost: 1000, icon: Zap },
                { title: '20% Discount', titleAr: 'خصم 20٪', cost: 500, icon: DollarSign },
                { title: 'Premium Month', titleAr: 'شهر بريميوم', cost: 5000, icon: Crown },
                { title: 'Gift Card SAR 50', titleAr: 'بطاقة هدية 50 ريال', cost: 3000, icon: Gift },
              ].map((reward, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                          <reward.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{isRTL ? reward.titleAr : reward.title}</h3>
                          <div className="flex items-center gap-1 text-orange-600 font-semibold">
                            <Star className="w-4 h-4" />
                            <span>{reward.cost} {isRTL ? 'نقاط' : 'points'}</span>
                          </div>
                        </div>
                        <Button 
                          variant={userStats.totalPoints >= reward.cost ? 'default' : 'outline'}
                          disabled={userStats.totalPoints < reward.cost}
                        >
                          {isRTL ? 'استبدال' : 'Redeem'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
