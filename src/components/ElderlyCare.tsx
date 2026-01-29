/**
 * Elderly Care Transport Component
 * 
 * Specialized transport for elderly passengers:
 * - Medical appointments
 * - Social visits
 * - Shopping assistance
 * - Wheelchair accessibility
 */

import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { 
  Heart, 
  Accessibility,
  Stethoscope, 
  ShoppingBag, 
  Users, 
  Clock,
  MapPin,
  Calendar
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from 'sonner@2.0.3';

export function ElderlyCare() {
  const { language } = useLanguage();
  const [tripType, setTripType] = useState('medical');
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [needsWheelchair, setNeedsWheelchair] = useState(false);
  const [needsAssistance, setNeedsAssistance] = useState(false);

  const handleBooking = () => {
    if (!pickupLocation || !destination || !date || !time) {
      toast.error(language === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill in all fields');
      return;
    }

    toast.success(
      language === 'ar'
        ? 'تم إرسال طلب الرعاية! سنتواصل معك قريباً'
        : 'Elderly care request sent! We\'ll contact you soon'
    );
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 mb-4">
          <Heart className="w-10 h-10 text-purple-600" />
        </div>
        <h1 className="text-3xl font-bold mb-2">
          {language === 'ar' ? 'رعاية كبار السن' : 'Elderly Care Transport'}
        </h1>
        <p className="text-muted-foreground">
          {language === 'ar'
            ? 'نقل آمن ومريح لكبار السن مع رعاية خاصة'
            : 'Safe and comfortable transport for seniors with special care'}
        </p>
      </div>

      {/* Service Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card
          className={`p-6 cursor-pointer transition-all ${
            tripType === 'medical' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
          }`}
          onClick={() => setTripType('medical')}
        >
          <Stethoscope className="w-10 h-10 text-primary mb-3" />
          <h3 className="font-semibold mb-1">
            {language === 'ar' ? 'المواعيد الطبية' : 'Medical Appointments'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {language === 'ar'
              ? 'نقل إلى المستشفيات والعيادات'
              : 'Transport to hospitals and clinics'}
          </p>
        </Card>

        <Card
          className={`p-6 cursor-pointer transition-all ${
            tripType === 'social' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
          }`}
          onClick={() => setTripType('social')}
        >
          <Users className="w-10 h-10 text-primary mb-3" />
          <h3 className="font-semibold mb-1">
            {language === 'ar' ? 'الزيارات الاجتماعية' : 'Social Visits'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {language === 'ar'
              ? 'زيارة العائلة والأصدقاء'
              : 'Visit family and friends'}
          </p>
        </Card>

        <Card
          className={`p-6 cursor-pointer transition-all ${
            tripType === 'shopping' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
          }`}
          onClick={() => setTripType('shopping')}
        >
          <ShoppingBag className="w-10 h-10 text-primary mb-3" />
          <h3 className="font-semibold mb-1">
            {language === 'ar' ? 'التسوق' : 'Shopping Assistance'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {language === 'ar'
              ? 'مساعدة في التسوق اليومي'
              : 'Help with daily shopping'}
          </p>
        </Card>

        <Card
          className={`p-6 cursor-pointer transition-all ${
            tripType === 'routine' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
          }`}
          onClick={() => setTripType('routine')}
        >
          <Clock className="w-10 h-10 text-primary mb-3" />
          <h3 className="font-semibold mb-1">
            {language === 'ar' ? 'الرحلات الروتينية' : 'Routine Trips'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {language === 'ar'
              ? 'رحلات منتظمة مجدولة'
              : 'Regular scheduled trips'}
          </p>
        </Card>
      </div>

      {/* Booking Form */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">
          {language === 'ar' ? 'تفاصيل الحجز' : 'Booking Details'}
        </h2>

        <div className="space-y-4">
          {/* Pickup Location */}
          <div>
            <Label htmlFor="pickup">
              <MapPin className="w-4 h-4 inline mr-1" />
              {language === 'ar' ? 'موقع الالتقاط' : 'Pickup Location'}
            </Label>
            <Input
              id="pickup"
              placeholder={language === 'ar' ? 'أدخل العنوان' : 'Enter address'}
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            />
          </div>

          {/* Destination */}
          <div>
            <Label htmlFor="destination">
              <MapPin className="w-4 h-4 inline mr-1" />
              {language === 'ar' ? 'الوجهة' : 'Destination'}
            </Label>
            <Input
              id="destination"
              placeholder={language === 'ar' ? 'أدخل الوجهة' : 'Enter destination'}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">
                <Calendar className="w-4 h-4 inline mr-1" />
                {language === 'ar' ? 'التاريخ' : 'Date'}
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <Label htmlFor="time">
                <Clock className="w-4 h-4 inline mr-1" />
                {language === 'ar' ? 'الوقت' : 'Time'}
              </Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          {/* Special Requirements */}
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={needsWheelchair}
                onChange={(e) => setNeedsWheelchair(e.target.checked)}
                className="w-4 h-4 text-primary"
              />
              <Accessibility className="w-5 h-5 text-primary" />
              <span>{language === 'ar' ? 'كرسي متحرك' : 'Wheelchair Access'}</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={needsAssistance}
                onChange={(e) => setNeedsAssistance(e.target.checked)}
                className="w-4 h-4 text-primary"
              />
              <Users className="w-5 h-5 text-primary" />
              <span>{language === 'ar' ? 'مساعدة شخصية' : 'Personal Assistance'}</span>
            </label>
          </div>

          {/* Additional Notes */}
          <div>
            <Label htmlFor="notes">
              {language === 'ar' ? 'ملاحظات إضافية' : 'Additional Notes'}
            </Label>
            <Textarea
              id="notes"
              placeholder={
                language === 'ar'
                  ? 'أي متطلبات خاصة أو ملاحظات'
                  : 'Any special requirements or notes'
              }
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleBooking}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            size="lg"
          >
            <Heart className="w-5 h-5 mr-2" />
            {language === 'ar' ? 'إرسال الطلب' : 'Submit Request'}
          </Button>
        </div>
      </Card>

      {/* Features */}
      <Card className="p-6 mt-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <h3 className="font-semibold mb-4">
          {language === 'ar' ? 'لماذا تختار رعاية كبار السن من Wassel؟' : 'Why Choose Wassel Elderly Care?'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-purple-900">
                {language === 'ar' ? 'سائقون مدربون' : 'Trained Drivers'}
              </p>
              <p className="text-sm text-purple-700">
                {language === 'ar'
                  ? 'متخصصون في رعاية كبار السن'
                  : 'Specialized in elderly care'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <Accessibility className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-purple-900">
                {language === 'ar' ? 'مركبات مجهزة' : 'Equipped Vehicles'}
              </p>
              <p className="text-sm text-purple-700">
                {language === 'ar'
                  ? 'كراسي متحركة ومساعدات للحركة'
                  : 'Wheelchair and mobility aids ready'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-purple-900">
                {language === 'ar' ? 'في الوقت المحدد' : 'Always On Time'}
              </p>
              <p className="text-sm text-purple-700">
                {language === 'ar'
                  ? 'نحترم مواعيدك الطبية'
                  : 'We respect your medical appointments'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-purple-900">
                {language === 'ar' ? 'مساعدة شخصية' : 'Personal Assistance'}
              </p>
              <p className="text-sm text-purple-700">
                {language === 'ar'
                  ? 'مساعدة من الباب إلى الباب'
                  : 'Door-to-door assistance available'}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}