import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Logo } from './Logo';
import { SimplifiedIcon } from './SimplifiedIcon';
import { Wordmark } from './Wordmark';

/**
 * Brand Showcase Component
 * 
 * Demonstrates the three-tier Wassel brand system:
 * 1. Detailed eco-city logo
 * 2. Simplified icon
 * 3. Wordmark/logotype
 * 
 * This component is for internal reference and testing.
 */
export function BrandShowcase() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 p-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">Wassel Brand System</h1>
        <p className="text-gray-600 text-lg">Three-tier visual identity optimized for all touchpoints</p>
      </div>

      {/* Detailed Logo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            1. Detailed Logo (Eco-City Illustration)
          </CardTitle>
          <CardDescription>
            Beautiful circular illustration - Best for hero sections, marketing, and large displays (48px+)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <Logo size="xl" showText={false} variant="detailed" rolling={true} />
              <p className="text-sm text-gray-600 font-mono">size="xl"</p>
              <p className="text-xs text-gray-500">64px - Hero sections</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="lg" showText={false} variant="detailed" rolling={true} />
              <p className="text-sm text-gray-600 font-mono">size="lg"</p>
              <p className="text-xs text-gray-500">48px - Featured</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="md" showText={false} variant="detailed" rolling={true} />
              <p className="text-sm text-gray-600 font-mono">size="md"</p>
              <p className="text-xs text-gray-500">40px - Cards</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="sm" showText={false} variant="detailed" rolling={true} />
              <p className="text-sm text-gray-600 font-mono">size="sm"</p>
              <p className="text-xs text-gray-500">32px - ⚠️ Too small</p>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <p className="text-sm font-semibold mb-3">With Text:</p>
            <div className="flex justify-center">
              <Logo size="lg" showText={true} variant="detailed" rolling={true} />
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-semibold mb-2">✅ Use For:</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Landing page hero sections</li>
              <li>• Dashboard welcome banners</li>
              <li>• Marketing materials (posters, web headers)</li>
              <li>• App splash screens</li>
              <li>• Social media covers</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Simplified Icon */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            2. Simplified Icon
          </CardTitle>
          <CardDescription>
            Minimal geometric design - Best for small sizes, app icons, favicons, and navigation (below 48px)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <SimplifiedIcon size="lg" />
              <p className="text-sm text-gray-600 font-mono">size="lg"</p>
              <p className="text-xs text-gray-500">48px - Max size</p>
            </div>
            <div className="text-center space-y-2">
              <SimplifiedIcon size="md" />
              <p className="text-sm text-gray-600 font-mono">size="md"</p>
              <p className="text-xs text-gray-500">32px - Standard</p>
            </div>
            <div className="text-center space-y-2">
              <SimplifiedIcon size="sm" />
              <p className="text-sm text-gray-600 font-mono">size="sm"</p>
              <p className="text-xs text-gray-500">24px - Navigation</p>
            </div>
            <div className="text-center space-y-2">
              <SimplifiedIcon size="xs" />
              <p className="text-sm text-gray-600 font-mono">size="xs"</p>
              <p className="text-xs text-gray-500">16px - Favicon</p>
            </div>
          </div>

          <div className="border-t pt-6">
            <p className="text-sm font-semibold mb-3">Color Variants:</p>
            <div className="flex gap-6 justify-center items-center">
              <div className="text-center space-y-2">
                <SimplifiedIcon size="md" className="text-primary" />
                <p className="text-xs text-gray-500">Primary</p>
              </div>
              <div className="text-center space-y-2">
                <SimplifiedIcon size="md" className="text-secondary" />
                <p className="text-xs text-gray-500">Secondary</p>
              </div>
              <div className="text-center space-y-2 bg-gray-900 p-4 rounded-lg">
                <SimplifiedIcon size="md" className="text-white" />
                <p className="text-xs text-white">White</p>
              </div>
              <div className="text-center space-y-2">
                <SimplifiedIcon size="md" className="text-gray-900" />
                <p className="text-xs text-gray-500">Black</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-semibold mb-2">✅ Use For:</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• App icons (iOS, Android, PWA)</li>
              <li>• Favicons (16px, 32px, 64px)</li>
              <li>• Navigation headers (mobile + desktop)</li>
              <li>• Small UI elements (badges, chips)</li>
              <li>• Loading spinners</li>
              <li>• Social media profile pictures</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Wordmark */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">✍️</span>
            3. Wordmark / Logotype
          </CardTitle>
          <CardDescription>
            Bilingual text-based logo - Best for navigation bars, footers, and text-heavy contexts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <Wordmark size="xl" showIcon={true} orientation="horizontal" />
              <p className="text-sm text-gray-600 font-mono">size="xl" with icon</p>
            </div>
            
            <div className="text-center space-y-2">
              <Wordmark size="lg" showIcon={true} orientation="horizontal" />
              <p className="text-sm text-gray-600 font-mono">size="lg" with icon</p>
            </div>
            
            <div className="text-center space-y-2">
              <Wordmark size="md" showIcon={true} orientation="horizontal" />
              <p className="text-sm text-gray-600 font-mono">size="md" with icon</p>
            </div>
            
            <div className="text-center space-y-2">
              <Wordmark size="sm" showIcon={false} orientation="horizontal" />
              <p className="text-sm text-gray-600 font-mono">size="sm" without icon</p>
            </div>
          </div>

          <div className="border-t pt-6">
            <p className="text-sm font-semibold mb-3">Vertical Orientation:</p>
            <div className="flex justify-center">
              <Wordmark size="lg" showIcon={true} orientation="vertical" />
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-semibold mb-2">✅ Use For:</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Main navigation bars</li>
              <li>• Footer branding</li>
              <li>• Email signatures</li>
              <li>• Documents and presentations</li>
              <li>• Partner/sponsor listings</li>
              <li>• Business cards</li>
              <li>• Print materials</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Smart Logo Component */}
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            Smart Logo Component (Auto Mode)
          </CardTitle>
          <CardDescription>
            The main Logo component intelligently switches between detailed and simplified based on size
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-5 gap-6">
            <div className="text-center space-y-2">
              <Logo size="xs" variant="auto" showText={false} rolling={true} />
              <p className="text-sm text-gray-600 font-mono">xs</p>
              <p className="text-xs text-green-600 font-semibold">→ Simplified</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="sm" variant="auto" showText={false} rolling={true} />
              <p className="text-sm text-gray-600 font-mono">sm</p>
              <p className="text-xs text-green-600 font-semibold">→ Simplified</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="md" variant="auto" showText={false} rolling={true} />
              <p className="text-sm text-gray-600 font-mono">md</p>
              <p className="text-xs text-blue-600 font-semibold">→ Detailed</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="lg" variant="auto" showText={false} rolling={true} />
              <p className="text-sm text-gray-600 font-mono">lg</p>
              <p className="text-xs text-blue-600 font-semibold">→ Detailed</p>
            </div>
            <div className="text-center space-y-2">
              <Logo size="xl" variant="auto" showText={false} rolling={true} />
              <p className="text-sm text-gray-600 font-mono">xl</p>
              <p className="text-xs text-blue-600 font-semibold">→ Detailed</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-primary/20">
            <p className="text-sm font-semibold mb-2">💡 Recommendation:</p>
            <p className="text-sm text-gray-700">
              Use <code className="bg-gray-100 px-2 py-1 rounded">variant="auto"</code> (default) for the best experience. 
              The component will automatically choose the optimal logo version based on size.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Reference */}
      <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle>📋 Quick Reference Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-primary mb-2">🌍 Detailed Logo</p>
              <p className="text-sm text-gray-700 mb-2">When: 48px+</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded block">
                &lt;Logo size="lg" variant="detailed" /&gt;
              </code>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-secondary mb-2">🎯 Simplified Icon</p>
              <p className="text-sm text-gray-700 mb-2">When: Below 48px</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded block">
                &lt;SimplifiedIcon size="sm" /&gt;
              </code>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="font-semibold text-accent mb-2">✍️ Wordmark</p>
              <p className="text-sm text-gray-700 mb-2">When: Text context</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded block">
                &lt;Wordmark size="md" showIcon /&gt;
              </code>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}