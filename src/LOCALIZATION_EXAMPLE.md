# 🌍 Localization Implementation Example

## Quick Start Example

Here's a simple before/after example of adding localization to a component:

### ❌ Before (Hardcoded English)

```tsx
import { Button } from './ui/button';
import { Card } from './ui/card';

export function MyComponent() {
  return (
    <Card>
      <h2>Dashboard</h2>
      <p>Welcome back!</p>
      <div>
        <span>Total Trips: 147</span>
        <span>Money Saved: $1,240</span>
      </div>
      <Button>View All Trips</Button>
      <Button>Settings</Button>
    </Card>
  );
}
```

### ✅ After (Fully Localized)

```tsx
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function MyComponent() {
  const { t, language, dir } = useLanguage();

  return (
    <Card dir={dir}>
      <h2>{t('dashboard.title')}</h2>
      <p>{t('dashboard.welcome')}</p>
      <div className={`flex gap-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
        <span>{t('dashboard.stats.totalTrips')}: 147</span>
        <span>{t('dashboard.stats.moneySaved')}: $1,240</span>
      </div>
      <Button>{t('dashboard.viewTrips')}</Button>
      <Button>{t('sidebar.settings')}</Button>
    </Card>
  );
}
```

**Output:**
- English: "Dashboard", "Welcome back!", "Total Trips: 147"
- Arabic: "لوحة التحكم", "مرحباً بعودتك", "إجمالي الرحلات: 147"
- RTL layout automatically applied in Arabic

---

## Real-World Example: Service Component

### ❌ Before: Hardcoded Gift Transport

```tsx
export function GiftTransport() {
  return (
    <div>
      <h1>Gift Transport</h1>
      <p>Send gifts anywhere</p>
      
      <div className="gift-types">
        <button>Flowers</button>
        <button>Cakes</button>
        <button>Jewelry</button>
      </div>
      
      <form>
        <label>Sender Name</label>
        <input placeholder="Your name" />
        
        <label>Recipient Name</label>
        <input placeholder="Recipient name" />
        
        <label>Delivery Address</label>
        <input placeholder="Enter address" />
        
        <button type="submit">Send Gift</button>
      </form>
    </div>
  );
}
```

### ✅ After: Fully Localized

```tsx
import { useLanguage } from '../contexts/LanguageContext';

export function GiftTransport() {
  const { t, dir } = useLanguage();

  return (
    <div dir={dir}>
      <h1>{t('services.gifts.title')}</h1>
      <p>{t('services.gifts.subtitle')}</p>
      
      <div className={`gift-types ${dir === 'rtl' ? 'rtl-grid' : ''}`}>
        <button>{t('services.gifts.flowers')}</button>
        <button>{t('services.gifts.cakeAndDesserts')}</button>
        <button>{t('services.gifts.jewelry')}</button>
      </div>
      
      <form>
        <label>{t('services.gifts.senderName')}</label>
        <input placeholder={t('services.gifts.senderName')} />
        
        <label>{t('services.gifts.recipientName')}</label>
        <input placeholder={t('services.gifts.recipientName')} />
        
        <label>{t('services.gifts.recipientAddress')}</label>
        <input placeholder={t('common.address')} />
        
        <button type="submit">{t('services.gifts.sendGift')}</button>
      </form>
    </div>
  );
}
```

**English Output:**
```
Gift Transport
Send gifts anywhere

[Flowers] [Cake & Desserts] [Jewelry]

Sender Name: [Your name]
Recipient Name: [Recipient name]
Delivery Address: [Address]

[Send Gift]
```

**Arabic Output (RTL):**
```
نقل الهدايا
أرسل هدايا إلى أي مكان

[مجوهرات] [كيك وحلويات] [زهور]  ← (reversed order)

اسمك: [اسمك]
اسم المستلم: [اسم المستلم]
عنوان التوصيل: [العنوان]

[أرسل هدية]
```

---

## Form Example with Validation

### ❌ Before: Hardcoded

```tsx
function BookingForm() {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!from) newErrors.from = "This field is required";
    if (!to) newErrors.to = "This field is required";
    if (!date) newErrors.date = "Please select a date";
    setErrors(newErrors);
  };

  return (
    <form>
      <div>
        <label>From</label>
        <input />
        {errors.from && <span className="error">{errors.from}</span>}
      </div>
      
      <div>
        <label>To</label>
        <input />
        {errors.to && <span className="error">{errors.to}</span>}
      </div>
      
      <div>
        <label>Date</label>
        <input type="date" />
        {errors.date && <span className="error">{errors.date}</span>}
      </div>
      
      <button>Book Now</button>
    </form>
  );
}
```

### ✅ After: Localized with Error Messages

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function BookingForm() {
  const { t, dir } = useLanguage();
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!from) newErrors.from = t('errors.requiredField');
    if (!to) newErrors.to = t('errors.requiredField');
    if (!date) newErrors.date = t('errors.requiredField');
    setErrors(newErrors);
  };

  const handleSubmit = () => {
    if (Object.keys(errors).length === 0) {
      toast.success(t('success.booked'));
    }
  };

  return (
    <form dir={dir}>
      <div>
        <label>{t('common.from')}</label>
        <input placeholder={t('common.from')} />
        {errors.from && <span className="error">{errors.from}</span>}
      </div>
      
      <div>
        <label>{t('common.to')}</label>
        <input placeholder={t('common.to')} />
        {errors.to && <span className="error">{errors.to}</span>}
      </div>
      
      <div>
        <label>{t('common.date')}</label>
        <input type="date" />
        {errors.date && <span className="error">{errors.date}</span>}
      </div>
      
      <button onClick={handleSubmit}>{t('common.bookNow')}</button>
    </form>
  );
}
```

---

## Toast Notifications Example

### ❌ Before

```tsx
// Success
toast.success("Trip booked successfully!");

// Error
toast.error("Something went wrong");

// Warning
toast.warning("Please verify your email");
```

### ✅ After

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { t } = useLanguage();

  // Success
  toast.success(t('success.booked'));

  // Error
  toast.error(t('errors.somethingWrong'));

  // Warning
  toast.warning(t('auth.verifyEmail'));
}
```

**Output:**
- English: "Trip booked successfully!"
- Arabic: "تم الحجز بنجاح!"

---

## Dynamic Content Example

### Scenario: Show trip count

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function TripStats({ count }) {
  const { t, language } = useLanguage();

  return (
    <div>
      {/* Static translation */}
      <h3>{t('dashboard.stats.totalTrips')}</h3>
      
      {/* Dynamic number - same in both languages */}
      <span className="count">{count}</span>
      
      {/* Conditional text based on language */}
      <p>
        {language === 'ar' 
          ? `لديك ${count} رحلة` 
          : `You have ${count} trips`
        }
      </p>
    </div>
  );
}
```

---

## Navigation Menu Example

### ❌ Before

```tsx
const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'trips', label: 'My Trips', icon: Car },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
];

return (
  <nav>
    {menuItems.map(item => (
      <button key={item.id}>
        <item.icon />
        <span>{item.label}</span>
      </button>
    ))}
  </nav>
);
```

### ✅ After

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function Navigation() {
  const { t, dir } = useLanguage();

  const menuItems = [
    { id: 'dashboard', translationKey: 'sidebar.dashboard', icon: Home },
    { id: 'trips', translationKey: 'sidebar.myTrips', icon: Car },
    { id: 'messages', translationKey: 'sidebar.messages', icon: MessageSquare },
    { id: 'settings', translationKey: 'sidebar.settings', icon: Settings },
  ];

  return (
    <nav dir={dir}>
      {menuItems.map(item => (
        <button 
          key={item.id}
          className={`flex items-center gap-2 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}
        >
          <item.icon />
          <span>{t(item.translationKey)}</span>
        </button>
      ))}
    </nav>
  );
}
```

**English:**
```
🏠 Dashboard
🚗 My Trips
💬 Messages
⚙️ Settings
```

**Arabic (RTL):**
```
لوحة التحكم 🏠  ← (icon on right)
رحلاتي 🚗
الرسائل 💬
الإعدادات ⚙️
```

---

## Select Dropdown Example

### ❌ Before

```tsx
<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select size" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="small">Small</SelectItem>
    <SelectItem value="medium">Medium</SelectItem>
    <SelectItem value="large">Large</SelectItem>
  </SelectContent>
</Select>
```

### ✅ After

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function SizeSelector() {
  const { t } = useLanguage();

  return (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder={t('services.delivery.packageSize')} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="small">{t('services.delivery.small')}</SelectItem>
        <SelectItem value="medium">{t('services.delivery.medium')}</SelectItem>
        <SelectItem value="large">{t('services.delivery.large')}</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

---

## Conditional Rendering Example

```tsx
import { useLanguage } from '../contexts/LanguageContext';

function Welcome() {
  const { t, language } = useLanguage();

  return (
    <div>
      <h1>{t('landing.hero.title')}</h1>
      
      {/* Show different images for different languages */}
      {language === 'ar' ? (
        <img src="/hero-ar.jpg" alt={t('landing.hero.title')} />
      ) : (
        <img src="/hero-en.jpg" alt={t('landing.hero.title')} />
      )}
      
      <p>{t('landing.hero.subtitle')}</p>
    </div>
  );
}
```

---

## Services Grid Example

### Full Component Migration

```tsx
import { useLanguage } from '../contexts/LanguageContext';
import { Package, Bike, Truck, Users, PawPrint } from 'lucide-react';

function ServicesGrid() {
  const { t, dir } = useLanguage();

  const services = [
    {
      id: 'delivery',
      icon: Package,
      titleKey: 'services.delivery.title',
      descKey: 'services.delivery.deliveryDesc',
      route: 'package-delivery'
    },
    {
      id: 'motorcycles',
      icon: Bike,
      titleKey: 'services.motorcycles.title',
      descKey: 'services.motorcycles.motorcyclesDesc',
      route: 'motorcycles'
    },
    {
      id: 'freight',
      icon: Truck,
      titleKey: 'services.freight.title',
      descKey: 'services.freight.freightDesc',
      route: 'freight'
    },
    // ... more services
  ];

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${dir === 'rtl' ? 'rtl' : ''}`}>
      {services.map(service => (
        <div key={service.id} className="card p-6">
          <service.icon className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-bold mb-2">{t(service.titleKey)}</h3>
          <p className="text-muted-foreground">{t(service.descKey)}</p>
          <Button className="mt-4" onClick={() => navigate(service.route)}>
            {t('common.learnMore')}
          </Button>
        </div>
      ))}
    </div>
  );
}
```

---

## Quick Migration Checklist

- [ ] Import `useLanguage` hook
- [ ] Destructure `t`, `language`, `dir`
- [ ] Replace all hardcoded strings with `t('key')`
- [ ] Add `dir={dir}` to root elements
- [ ] Update flex directions for RTL
- [ ] Test in both languages
- [ ] Verify RTL layout
- [ ] Check form validations
- [ ] Test toast notifications

---

## Common Patterns

### Pattern 1: Basic Text
```tsx
const { t } = useLanguage();
<h1>{t('section.title')}</h1>
```

### Pattern 2: With RTL Layout
```tsx
const { t, dir } = useLanguage();
<div dir={dir} className={dir === 'rtl' ? 'flex-row-reverse' : ''}>
  {content}
</div>
```

### Pattern 3: Conditional Logic
```tsx
const { t, language } = useLanguage();
const greeting = language === 'ar' ? 'مرحباً' : 'Hello';
```

### Pattern 4: Dynamic Placeholders
```tsx
const { t } = useLanguage();
<input placeholder={t('auth.email')} />
```

### Pattern 5: Array of Items
```tsx
const { t } = useLanguage();
const items = [
  { label: t('common.save') },
  { label: t('common.cancel') },
];
```

---

## 🎉 You're Ready!

You now have everything needed to create a fully bilingual Arabic/English application with proper RTL support!

**Remember:**
- Always use `t()` for text
- Add `dir={dir}` for RTL support
- Test in both languages
- Consider RTL layout adjustments

Happy localizing! 🌍
