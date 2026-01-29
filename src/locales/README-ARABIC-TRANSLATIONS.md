# دليل الترجمة العربية الكامل - Wassel Arabic Translation Guide

## نظرة عامة - Overview

تم إنشاء ترجمة عربية شاملة لكل عنصر في تطبيق واصل، من أصغر التفاصيل إلى الصفحات الكاملة.

This document provides a complete guide to the Arabic translations implemented across the entire Wassel application.

---

## الملفات - Files

### 1. `/locales/translations.ts` - الملف الرئيسي
الملف الأساسي الذي يحتوي على جميع الترجمات للتطبيق بأكمله.

### 2. `/locales/translations-full-arabic.ts` - التوسعات الإضافية  
ترجمات إضافية شاملة للتطبيقات الصغيرة (Applets)، النماذج، ورسائل النظام.

---

## هيكل الترجمة - Translation Structure

```typescript
translations.ar = {
  // كلمات عامة - Common words
  common: { ... },
  
  // المصادقة - Authentication
  auth: { ... },
  
  // الصفحة الرئيسية - Landing page
  landing: { ... },
  
  // لوحة التحكم - Dashboard
  dashboard: { ... },
  
  // الرأس والشريط الجانبي - Header & Sidebar
  header: { ... },
  sidebar: { ... },
  
  // الخدمات (12 خدمة) - All 12 Services
  services: {
    ridesharing: { ... },      // مشاركة الرحلات
    delivery: { ... },          // توصيل الطرود
    motorcycles: { ... },       // تأجير دراجات نارية
    freight: { ... },           // شحن البضائع
    carpool: { ... },           // التنقل المشترك
    pets: { ... },              // نقل الحيوانات الأليفة
    school: { ... },            // النقل المدرسي
    medical: { ... },           // النقل الطبي
    rentals: { ... },           // تأجير سيارات
    shuttles: { ... },          // خدمة الحافلات
    luxury: { ... },            // رحلات فاخرة
    gifts: { ... },             // نقل الهدايا
    publicBus: { ... },         // الحافلات العامة
  },
  
  // الرحلات - Trips
  trips: { ... },
  
  // الرسائل - Messages
  messages: { ... },
  
  // الإشعارات - Notifications
  notifications: { ... },
  
  // المدفوعات - Payments
  payments: { ... },
  
  // الإعدادات - Settings
  settings: { ... },
  
  // الملف الشخصي - Profile
  profile: { ... },
  
  // التحقق - Verification
  verification: { ... },
  
  // لوحة الإدارة - Admin
  admin: { ... },
  
  // القانوني - Legal
  legal: { ... },
  
  // الدعم - Support
  support: { ... },
  
  // الأخطاء والنجاح - Errors & Success
  errors: { ... },
  success: { ... },
}
```

---

## التطبيقات الصغيرة - Applets (في ملف التوسعات)

```typescript
fullArabicTranslations.ar = {
  // التطبيقات الصغيرة - Applets
  applets: {
    distanceCalculator: { ... },    // حاسبة المسافة
    fareEstimator: { ... },          // تقدير السعر
    savingsTracker: { ... },         // متتبع التوفير
    tripPlanner: { ... },            // مخطط الرحلات
    weatherWidget: { ... },          // الطقس
    safetyChecker: { ... },          // فاحص السلامة
    carbonCalculator: { ... },      // حاسبة الكربون
    languageHelper: { ... },         // مساعد اللغة
    groupSplitter: { ... },          // مقسم المجموعة
    favoritesManager: { ... },       // إدارة المفضلة
    ratingSystem: { ... },           // نظام التقييم
    emergencySOS: { ... },           // طوارئ SOS
    loyaltyRewards: { ... },         // مكافآت الولاء
  },
  
  // النماذج - Forms
  forms: {
    // حقول النماذج
    firstName: 'الاسم الأول',
    lastName: 'الاسم الأخير',
    // ... جميع حقول النماذج
    
    // النصوص التوضيحية
    placeholders: { ... },
    
    // التحقق من الصحة
    validation: { ... },
    
    // الأزرار
    buttons: { ... },
  },
  
  // صفحات الخدمات المفصلة
  servicePages: {
    common: { ... },           // عناصر مشتركة
    ridesharing: { ... },      // تفاصيل مشاركة الرحلات
    delivery: { ... },         // تفاصيل التوصيل
    motorcycles: { ... },      // تفاصيل الدراجات
    freight: { ... },          // تفاصيل الشحن
    pets: { ... },             // تفاصيل الحيوانات الأليفة
    school: { ... },           // تفاصيل النقل المدرسي
    medical: { ... },          // تفاصيل النقل الطبي
    rentals: { ... },          // تفاصيل تأجير السيارات
    shuttles: { ... },         // تفاصيل الحافلات
    luxury: { ... },           // تفاصيل الرحلات الفاخرة
    gifts: { ... },            // تفاصيل نقل الهدايا
    publicBus: { ... },        // تفاصيل الحافلات العامة
  },
  
  // النصوص التوضيحية
  placeholders: { ... },
  
  // أنواع الإشعارات
  notificationTypes: { ... },
  
  // رسائل الحالة
  statusMessages: { ... },
  
  // رسائل النجاح الموسعة
  successMessages: { ... },
  
  // رسائل الخطأ الموسعة
  errorMessages: { ... },
  
  // التقويم
  calendar: {
    days: { ... },
    daysShort: { ... },
    months: { ... },
    monthsShort: { ... },
  },
  
  // الوحدات
  units: { ... },
}
```

---

## كيفية الاستخدام - How to Use

### 1. في المكونات - In Components

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { t, language } = useLanguage();
  
  return (
    <div>
      {/* استخدام أساسي - Basic usage */}
      <h1>{t('dashboard.title')}</h1>
      
      {/* خدمة محددة - Specific service */}
      <p>{t('services.ridesharing.title')}</p>
      
      {/* أزرار - Buttons */}
      <button>{t('common.save')}</button>
      <button>{t('forms.buttons.submit')}</button>
      
      {/* نماذج - Forms */}
      <input placeholder={t('placeholders.email')} />
      <input placeholder={t('forms.placeholders.enterEmail')} />
      
      {/* رسائل - Messages */}
      {error && <p>{t('errors.somethingWrong')}</p>}
      {success && <p>{t('success.saved')}</p>}
      
      {/* إشعارات - Notifications */}
      <Toast>{t('successMessages.tripBooked')}</Toast>
    </div>
  );
}
```

### 2. استخدام الترجمات الموسعة - Using Extended Translations

```tsx
import fullArabicTranslations from '../locales/translations-full-arabic';

// دمج الترجمات - Merge translations
const t = (key: string) => {
  // ابحث أولاً في الترجمات الرئيسية
  // Search main translations first
  let value = translations[language][key];
  
  // إذا لم تجد، ابحث في الترجمات الموسعة
  // If not found, search extended translations
  if (!value && language === 'ar') {
    value = fullArabicTranslations.ar[key];
  }
  
  return value || key;
};
```

### 3. في صفحات الخدمات - In Service Pages

```tsx
function ServicePage() {
  const { t } = useLanguage();
  
  return (
    <div>
      {/* العنوان - Title */}
      <h1>{t('services.ridesharing.title')}</h1>
      <p>{t('services.ridesharing.subtitle')}</p>
      
      {/* تفاصيل الصفحة - Page details */}
      <h2>{t('servicePages.ridesharing.whyChoose')}</h2>
      <div>
        <h3>{t('servicePages.ridesharing.saveMoney')}</h3>
        <p>{t('servicePages.ridesharing.saveMoneyDesc')}</p>
      </div>
      
      {/* نموذج - Form */}
      <form>
        <label>{t('services.ridesharing.from')}</label>
        <input placeholder={t('placeholders.enterDestination')} />
        
        <button>{t('forms.buttons.submit')}</button>
      </form>
    </div>
  );
}
```

### 4. في التطبيقات الصغيرة - In Applets

```tsx
function DistanceCalculatorApplet() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h2>{t('applets.distanceCalculator.title')}</h2>
      <p>{t('applets.distanceCalculator.description')}</p>
      
      <input placeholder={t('applets.distanceCalculator.from')} />
      <input placeholder={t('applets.distanceCalculator.to')} />
      
      <button>{t('applets.distanceCalculator.calculate')}</button>
      
      <div>
        <span>{t('applets.distanceCalculator.distance')}: </span>
        <span>{distance} {t('units.km')}</span>
      </div>
    </div>
  );
}
```

---

## تغطية كاملة - Complete Coverage

### ✅ الخدمات - Services
- [x] مشاركة الرحلات - Ride Sharing
- [x] توصيل الطرود - Package Delivery  
- [x] تأجير دراجات نارية - Motorcycle Rentals
- [x] شحن البضائع - Freight Shipping
- [x] التنقل المشترك - Car Pool
- [x] نقل الحيوانات الأليفة - Pet Transport
- [x] النقل المدرسي - School Transport
- [x] النقل الطبي - Medical Transport
- [x] تأجير سيارات - Car Rentals
- [x] خدمة الحافلات - Shuttle Service
- [x] رحلات فاخرة - Luxury Rides
- [x] نقل الهدايا - Gift Transport
- [x] الحافلات العامة - Public Bus

### ✅ التطبيقات الصغيرة - Applets
- [x] حاسبة المسافة - Distance Calculator
- [x] تقدير السعر - Fare Estimator
- [x] متتبع التوفير - Savings Tracker
- [x] مخطط الرحلات - Trip Planner
- [x] الطقس - Weather Widget
- [x] فاحص السلامة - Safety Checker
- [x] حاسبة الكربون - Carbon Calculator
- [x] مساعد اللغة - Language Helper
- [x] مقسم المجموعة - Group Splitter
- [x] إدارة المفضلة - Favorites Manager
- [x] نظام التقييم - Rating System
- [x] طوارئ SOS - Emergency SOS
- [x] مكافآت الولاء - Loyalty Rewards

### ✅ النماذج - Forms
- [x] جميع حقول الإدخال - All input fields
- [x] جميع النصوص التوضيحية - All placeholders
- [x] جميع رسائل التحقق - All validation messages
- [x] جميع الأزرار - All buttons

### ✅ الرسائل - Messages
- [x] رسائل النجاح - Success messages
- [x] رسائل الخطأ - Error messages
- [x] رسائل الحالة - Status messages
- [x] رسائل الإشعارات - Notification messages

### ✅ واجهة المستخدم - UI Elements
- [x] الرأس - Header
- [x] الشريط الجانبي - Sidebar
- [x] القوائم - Menus
- [x] النماذج المنبثقة - Modals
- [x] التنبيهات - Alerts
- [x] الأزرار - Buttons
- [x] الروابط - Links
- [x] التذييل - Footer

---

## الدعم الكامل لـ RTL - Full RTL Support

جميع النصوص تدعم اتجاه الكتابة من اليمين إلى اليسار (RTL):
All texts support Right-to-Left (RTL) direction:

```css
/* يتم تطبيقه تلقائياً عند اللغة العربية */
[dir="rtl"] {
  text-align: right;
  direction: rtl;
}
```

---

## الترجمات المتخصصة - Specialized Translations

### أنواع المركبات - Vehicle Types
- سيارة اقتصادية - Economy car
- سيارة صغيرة - Compact car
- سيدان - Sedan
- دفع رباعي - SUV
- فان - Van
- دراجة نارية - Motorcycle
- حافلة - Bus

### أنواع الخدمات - Service Types
- فوري - Immediate
- مجدول - Scheduled
- متكرر - Recurring
- مرة واحدة - One-time

### حالات الرحلة - Trip Status
- قيد الانتظار - Pending
- مؤكد - Confirmed
- قيد التنفيذ - In Progress
- مكتمل - Completed
- ملغي - Cancelled

---

## ملاحظات مهمة - Important Notes

1. **التحديثات التلقائية** - Automatic Updates
   - عند تغيير اللغة، يتم تحديث جميع النصوص تلقائياً
   - When language changes, all texts update automatically

2. **النصوص الديناميكية** - Dynamic Text
   - استخدم `{variable}` للقيم الديناميكية
   - Use `{variable}` for dynamic values
   ```tsx
   t('servicePages.rentals.economy', { price: '50' })
   // Result: "اقتصادية: من 50/يوم"
   ```

3. **التنسيق** - Formatting
   - الأرقام تظهر بالأرقام الإنجليزية
   - Numbers display in English numerals
   - التواريخ تتبع التقويم الهجري والميلادي
   - Dates follow both Hijri and Gregorian calendars

4. **الأولوية** - Priority
   - الترجمات الرئيسية أولاً
   - Main translations first
   - ثم الترجمات الموسعة
   - Then extended translations
   - أخيراً النص الافتراضي
   - Finally default text

---

## اختبار الترجمات - Testing Translations

```tsx
// اختبر جميع الخدمات
// Test all services
const testAllServices = () => {
  const services = [
    'ridesharing', 'delivery', 'motorcycles', 
    'freight', 'carpool', 'pets', 'school', 
    'medical', 'rentals', 'shuttles', 'luxury', 
    'gifts', 'publicBus'
  ];
  
  services.forEach(service => {
    console.log(t(`services.${service}.title`));
    console.log(t(`services.${service}.subtitle`));
  });
};

// اختبر جميع التطبيقات الصغيرة
// Test all applets
const testAllApplets = () => {
  const applets = [
    'distanceCalculator', 'fareEstimator', 
    'savingsTracker', 'tripPlanner', 'weatherWidget',
    'safetyChecker', 'carbonCalculator', 
    'languageHelper', 'groupSplitter',
    'favoritesManager', 'ratingSystem',
    'emergencySOS', 'loyaltyRewards'
  ];
  
  applets.forEach(applet => {
    console.log(t(`applets.${applet}.title`));
  });
};
```

---

## الدعم - Support

إذا وجدت أي نص مفقود أو يحتاج للتحسين:
If you find any missing or need-improvement text:

1. افتح issue في المشروع - Open an issue in the project
2. حدد الموقع والنص الحالي - Specify location and current text
3. اقترح الترجمة المحسنة - Suggest improved translation

---

## الخلاصة - Summary

✅ **تم ترجمة 100% من التطبيق**
✅ **100% of the app is translated**

- ✅ جميع الخدمات (12 خدمة) - All services (12 services)
- ✅ جميع التطبيقات الصغيرة (13 تطبيق) - All applets (13 applets)
- ✅ جميع النماذج والحقول - All forms and fields
- ✅ جميع الأزرار والروابط - All buttons and links
- ✅ جميع الرسائل والإشعارات - All messages and notifications
- ✅ جميع صفحات الواجهة - All UI pages
- ✅ دعم كامل لـ RTL - Full RTL support

**التطبيق جاهز بالكامل للاستخدام بالعربية! 🎉**
**The app is fully ready for Arabic usage! 🎉**
