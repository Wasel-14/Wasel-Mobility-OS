/**
 * Logo Animation Demo Component
 * 
 * Visual showcase of different logo animation options
 * Use this for testing and presenting animation variants
 */

import { Logo } from './Logo';
import { LogoAnimatedCSS } from './LogoAnimatedCSS';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';

export function LogoAnimationDemo() {
  const { language } = useLanguage();

  const demos = [
    {
      title: 'Motion Version (Default)',
      subtitle: 'Framer Motion - Full Control',
      component: <Logo size="xl" showText={true} animate={true} />
    },
    {
      title: 'CSS Version',
      subtitle: 'Pure CSS - Better Performance',
      component: <LogoAnimatedCSS size="xl" showText={true} animate={true} />
    },
    {
      title: 'No Animation',
      subtitle: 'Static - For Navigation',
      component: <Logo size="xl" showText={true} animate={false} />
    },
    {
      title: 'Icon Only (Animated)',
      subtitle: 'Compact - For Sidebar',
      component: <Logo size="lg" showText={false} animate={true} />
    },
    {
      title: 'Extra Large',
      subtitle: 'Hero Section',
      component: <Logo size="xl" showText={true} animate={true} />
    },
    {
      title: 'Small Size',
      subtitle: 'Mobile Header',
      component: <Logo size="sm" showText={true} animate={true} />
    }
  ];

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {language === 'ar' ? 'عرض الشعار المتحرك' : 'Logo Animation Demo'}
        </h1>
        <p className="text-muted-foreground">
          {language === 'ar' 
            ? 'اختبر خيارات الحركة المختلفة للشعار'
            : 'Test different logo animation options'}
        </p>
      </div>

      {/* Animation Tips */}
      <Card className="p-6 mb-8 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <span>💡</span>
          {language === 'ar' ? 'نصائح الحركة' : 'Animation Tips'}
        </h2>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>
              {language === 'ar' 
                ? 'مرر الماوس فوق الشعار لإيقاف الدوران'
                : 'Hover over any logo to pause rotation'}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>
              {language === 'ar'
                ? 'دوران كامل كل 10 ثوانٍ'
                : 'Full rotation every 10 seconds'}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>
              {language === 'ar'
                ? 'تكبير طفيف عند التمرير (1.05x)'
                : 'Slight scale on hover (1.05x)'}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>
              {language === 'ar'
                ? 'يحترم تفضيلات إمكانية الوصول'
                : 'Respects prefers-reduced-motion'}
            </span>
          </li>
        </ul>
      </Card>

      {/* Demo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {demos.map((demo, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              {/* Logo Display */}
              <div className="mb-4 min-h-[100px] flex items-center justify-center">
                {demo.component}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg mb-1">
                {demo.title}
              </h3>

              {/* Subtitle */}
              <p className="text-sm text-muted-foreground mb-3">
                {demo.subtitle}
              </p>

              {/* Badge */}
              <Badge variant="secondary" className="text-xs">
                {index < 2 ? 'Recommended' : 'Alternative'}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Technical Specs */}
      <Card className="p-6 mt-8">
        <h2 className="font-semibold mb-4">
          {language === 'ar' ? 'المواصفات التقنية' : 'Technical Specifications'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2 text-sm text-muted-foreground">Animation</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>Duration:</strong> 10 seconds</li>
              <li><strong>Timing:</strong> Linear</li>
              <li><strong>Direction:</strong> Clockwise (0° → 360°)</li>
              <li><strong>Loop:</strong> Infinite</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2 text-sm text-muted-foreground">Interaction</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>Hover:</strong> Pause rotation</li>
              <li><strong>Scale:</strong> 1.05x on hover</li>
              <li><strong>Transition:</strong> 200ms ease-out</li>
              <li><strong>A11y:</strong> Respects reduced motion</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2 text-sm text-muted-foreground">Performance</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>GPU:</strong> Accelerated</li>
              <li><strong>FPS:</strong> 60 (smooth)</li>
              <li><strong>Transform:</strong> Optimized</li>
              <li><strong>No Repaint:</strong> Composited layer</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2 text-sm text-muted-foreground">Compatibility</h3>
            <ul className="space-y-1 text-sm">
              <li><strong>Chrome:</strong> 90+</li>
              <li><strong>Safari:</strong> 14+</li>
              <li><strong>Firefox:</strong> 88+</li>
              <li><strong>Mobile:</strong> ✅ All modern</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Usage Examples */}
      <Card className="p-6 mt-8 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <h2 className="font-semibold mb-4 text-purple-900">
          {language === 'ar' ? 'أمثلة الاستخدام' : 'Usage Examples'}
        </h2>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg border border-purple-100">
            <p className="text-sm font-medium mb-2">Landing Page (Animated):</p>
            <code className="text-xs bg-purple-100 px-2 py-1 rounded">
              {'<Logo size="xl" showText={true} animate={true} />'}
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg border border-purple-100">
            <p className="text-sm font-medium mb-2">Navigation (Static):</p>
            <code className="text-xs bg-purple-100 px-2 py-1 rounded">
              {'<Logo size="md" showText={true} animate={false} />'}
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg border border-purple-100">
            <p className="text-sm font-medium mb-2">Sidebar (Icon Only):</p>
            <code className="text-xs bg-purple-100 px-2 py-1 rounded">
              {'<Logo size="lg" showText={false} animate={true} />'}
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg border border-purple-100">
            <p className="text-sm font-medium mb-2">CSS Version (Performance):</p>
            <code className="text-xs bg-purple-100 px-2 py-1 rounded">
              {'<LogoAnimatedCSS size="xl" showText={true} animate={true} />'}
            </code>
          </div>
        </div>
      </Card>
    </div>
  );
}
