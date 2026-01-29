/**
 * Emergency SOS Component
 * 
 * Standalone emergency button for critical situations
 * - Quick emergency alert
 * - SMS to emergency contacts
 * - Location sharing
 * - 24/7 support access
 */

import { useState } from 'react';
import { Shield, Phone, MapPin, AlertTriangle, Users, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071`;

export function EmergencySOS() {
  const { user, session } = useAuth();
  const { t, language } = useLanguage();
  const [activating, setActivating] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const handleEmergencySOS = async () => {
    if (!user) {
      toast.error('Please log in to use emergency services');
      return;
    }

    const confirmed = window.confirm(
      language === 'ar'
        ? 'هل أنت في حالة طوارئ؟ سيتم إرسال تنبيه لجهات الاتصال الخاصة بك'
        : 'Are you in an emergency? Your emergency contacts will be alerted.'
    );

    if (!confirmed) return;

    setActivating(true);

    try {
      // Get current location
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const location = `${position.coords.latitude}, ${position.coords.longitude}`;

      // Send emergency alert via Twilio
      const response = await fetch(`${API_BASE}/twilio/send-emergency-alert`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token || publicAnonKey}`,
        },
        body: JSON.stringify({
          trip_id: 'emergency_standalone',
          location,
        }),
      });

      if (response.ok) {
        setSosActive(true);
        toast.success(
          language === 'ar'
            ? 'تم إرسال تنبيه الطوارئ! المساعدة في الطريق'
            : 'Emergency alert sent! Help is on the way'
        );

        // Auto-deactivate after 2 minutes
        setTimeout(() => {
          setSosActive(false);
        }, 120000);
      } else {
        throw new Error('Failed to send alert');
      }
    } catch (error) {
      console.error('Emergency SOS error:', error);
      toast.error(
        language === 'ar'
          ? 'فشل إرسال التنبيه. يرجى الاتصال بالطوارئ: 999'
          : 'Failed to send alert. Please call emergency: 999'
      );
    } finally {
      setActivating(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 mb-4">
          <Shield className="w-10 h-10 text-red-600" />
        </div>
        <h1 className="text-3xl font-bold mb-2">
          {language === 'ar' ? 'مركز الطوارئ' : 'Emergency Center'}
        </h1>
        <p className="text-muted-foreground">
          {language === 'ar'
            ? 'نحن هنا لمساعدتك على مدار الساعة'
            : 'We\'re here to help you 24/7'}
        </p>
      </div>

      {/* Emergency SOS Button */}
      <Card className="p-8 mb-6 bg-gradient-to-br from-red-50 to-white border-red-200">
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleEmergencySOS}
            disabled={activating || sosActive}
            className={`
              w-48 h-48 rounded-full text-xl font-bold
              ${sosActive 
                ? 'bg-green-600 hover:bg-green-700 animate-pulse' 
                : 'bg-red-600 hover:bg-red-700'}
              shadow-xl hover:shadow-2xl transition-all
            `}
          >
            {activating ? (
              <div className="flex flex-col items-center gap-2">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white" />
                <span>{language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>
              </div>
            ) : sosActive ? (
              <div className="flex flex-col items-center gap-2">
                <Shield className="w-16 h-16" />
                <span>{language === 'ar' ? 'نشط' : 'Active'}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <AlertTriangle className="w-16 h-16" />
                <span>{language === 'ar' ? 'SOS' : 'SOS'}</span>
              </div>
            )}
          </Button>
          
          <p className="text-sm text-muted-foreground mt-4">
            {language === 'ar'
              ? 'اضغط للحصول على مساعدة فورية'
              : 'Tap for immediate help'}
          </p>
        </div>
      </Card>

      {/* What Happens */}
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          {language === 'ar' ? 'ماذا يحدث عند الضغط على SOS؟' : 'What happens when you press SOS?'}
        </h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">
                {language === 'ar' ? 'إخطار جهات الاتصال الطارئة' : 'Emergency Contacts Notified'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'ar'
                  ? 'يتم إرسال رسالة SMS فورية مع موقعك'
                  : 'Instant SMS sent with your location'}
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">
                {language === 'ar' ? 'مشاركة الموقع المباشر' : 'Live Location Sharing'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'ar'
                  ? 'يتم مشاركة موقعك الحالي تلقائياً'
                  : 'Your current location is automatically shared'}
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">
                {language === 'ar' ? 'دعم على مدار الساعة' : '24/7 Support Access'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'ar'
                  ? 'فريقنا جاهز للمساعدة فوراً'
                  : 'Our team is ready to help immediately'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">
                {language === 'ar' ? 'مراقبة مستمرة' : 'Continuous Monitoring'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'ar'
                  ? 'نبقى معك حتى يتم حل الموقف'
                  : 'We stay with you until the situation is resolved'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Emergency Numbers */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          {language === 'ar' ? 'أرقام الطوارئ' : 'Emergency Numbers'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="tel:999" className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <Phone className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="font-semibold">{language === 'ar' ? 'الشرطة' : 'Police'}</p>
              <p className="text-2xl font-bold text-red-600">999</p>
            </div>
          </a>

          <a href="tel:998" className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <Phone className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="font-semibold">{language === 'ar' ? 'الإسعاف' : 'Ambulance'}</p>
              <p className="text-2xl font-bold text-orange-600">998</p>
            </div>
          </a>

          <a href="tel:997" className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
              <Phone className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="font-semibold">{language === 'ar' ? 'الدفاع المدني' : 'Civil Defense'}</p>
              <p className="text-2xl font-bold text-amber-600">997</p>
            </div>
          </a>

          <a href="tel:996" className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold">{language === 'ar' ? 'الكهرباء والماء' : 'Electricity & Water'}</p>
              <p className="text-2xl font-bold text-blue-600">996</p>
            </div>
          </a>
        </div>
      </Card>

      {/* Safety Tips */}
      <Card className="p-6 mt-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-2 text-blue-900">
          {language === 'ar' ? 'نصائح السلامة' : 'Safety Tips'}
        </h3>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>{language === 'ar' ? 'احتفظ بهاتفك مشحوناً دائماً' : 'Keep your phone charged at all times'}</li>
          <li>{language === 'ar' ? 'شارك رحلاتك مع الأصدقاء' : 'Share your trips with friends'}</li>
          <li>{language === 'ar' ? 'تحقق من تقييمات السائق' : 'Check driver ratings'}</li>
          <li>{language === 'ar' ? 'اتبع حدسك - إذا شعرت بعدم الأمان، اطلب المساعدة' : 'Trust your instincts - if you feel unsafe, ask for help'}</li>
        </ul>
      </Card>
    </div>
  );
}
