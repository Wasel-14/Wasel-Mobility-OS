/**
 * Logo Showcase - Hero Display
 * 
 * Beautiful presentation of the animated logo
 * Perfect for landing pages and hero sections
 */

import { Logo } from './Logo';
import { useLanguage } from '../contexts/LanguageContext';
import { Sparkles, Zap, Palette } from 'lucide-react';

export function LogoShowcase() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Main Logo Display */}
        <div className="text-center mb-12">
          <div className="inline-block p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl">
            <Logo size="xl" showText={true} animate={true} />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mt-8 mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {language === 'ar' ? 'شعار واصل المتحرك' : 'Wassel Animated Logo'}
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'تجربة تفاعلية سلسة مع دوران سلس وتأثيرات متميزة'
              : 'A premium interactive experience with smooth rotation and elegant effects'}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">
              {language === 'ar' ? 'دوران سلس' : 'Smooth Rotation'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' 
                ? '10 ثوانٍ لكل دورة كاملة'
                : '10 seconds per full rotation'}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">
              {language === 'ar' ? 'تفاعل ذكي' : 'Smart Interaction'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' 
                ? 'إيقاف مؤقت عند التمرير'
                : 'Pauses on hover'}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">
              {language === 'ar' ? 'إمكانية الوصول' : 'Accessibility'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' 
                : 'يحترم تفضيلات المستخدم'
                : 'Respects user preferences'}
            </p>
          </div>
        </div>

        {/* Live Examples */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {language === 'ar' ? 'أمثلة حية' : 'Live Examples'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Example 1: Landing Page */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 p-6 rounded-2xl mb-3">
                <Logo size="xl" showText={true} animate={true} className="mx-auto" />
              </div>
              <h4 className="font-semibold mb-1">
                {language === 'ar' ? 'الصفحة الرئيسية' : 'Landing Page'}
              </h4>
              <p className="text-xs text-muted-foreground">
                {language === 'ar' ? 'كبير ومتحرك' : 'Large & Animated'}
              </p>
            </div>

            {/* Example 2: Navigation */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 p-6 rounded-2xl mb-3">
                <Logo size="md" showText={true} animate={false} className="mx-auto" />
              </div>
              <h4 className="font-semibold mb-1">
                {language === 'ar' ? 'شريط التنقل' : 'Navigation'}
              </h4>
              <p className="text-xs text-muted-foreground">
                {language === 'ar' ? 'متوسط وثابت' : 'Medium & Static'}
              </p>
            </div>

            {/* Example 3: Icon Only */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 p-6 rounded-2xl mb-3">
                <Logo size="lg" showText={false} animate={true} className="mx-auto" />
              </div>
              <h4 className="font-semibold mb-1">
                {language === 'ar' ? 'الأيقونة فقط' : 'Icon Only'}
              </h4>
              <p className="text-xs text-muted-foreground">
                {language === 'ar' ? 'مدمج ومتحرك' : 'Compact & Animated'}
              </p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p className="mb-2">
            {language === 'ar' 
              ? '💡 مرر الماوس فوق أي شعار لإيقاف الحركة مؤقتاً'
              : '💡 Hover over any logo to pause the animation'}
          </p>
          <p>
            {language === 'ar' 
              ? '🎨 تكبير طفيف (1.05x) عند التمرير'
              : '🎨 Slight scale (1.05x) on hover'}
          </p>
        </div>
      </div>
    </div>
  );
}
