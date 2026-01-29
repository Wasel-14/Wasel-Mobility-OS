# Wassel - Quick Reference Guide

Quick access to common tasks and code snippets for the Wassel application.

---

## 🚀 Common Tasks

### 1. Create a New Service Hub

```tsx
// /components/MyNewServiceHub.tsx
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function MyNewServiceHub() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 to-slate-900 text-white p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Service Name</h1>
          <p className="text-xl">Service description</p>
        </div>
      </div>

      {/* Tabs for different service types */}
      <Tabs defaultValue="type1" className="w-full">
        <TabsList>
          <TabsTrigger value="type1">Type 1</TabsTrigger>
          <TabsTrigger value="type2">Type 2</TabsTrigger>
        </TabsList>
        
        <TabsContent value="type1">
          <Card>
            <CardHeader>
              <CardTitle>Type 1 Service</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Your form/content here */}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

**Then add to App.tsx**:
```tsx
import { MyNewServiceHub } from './components/MyNewServiceHub';

// In renderPage():
case 'my-new-service':
  return <MyNewServiceHub />;
```

---

### 2. Add a New API Endpoint

**Backend** (`/supabase/functions/server/index.tsx`):
```tsx
app.get("/make-server-0b1f4071/my-endpoint", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Your logic here
    const data = await kv.get(`key:${user.id}`);
    
    return c.json({ data });
  } catch (error) {
    console.error('Error in my-endpoint:', error);
    return c.json({ error: 'Failed to fetch data' }, 500);
  }
});
```

**Frontend** (`/services/api.ts`):
```tsx
export const myAPI = {
  async getData() {
    const { token } = await getAuthDetails();
    
    const response = await fetch(`${API_URL}/my-endpoint`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) throw new Error('Failed to fetch');
    return await response.json();
  }
};
```

**Use in Component**:
```tsx
import { useAPI } from '../hooks/useAPI';
import { myAPI } from '../services/api';

function MyComponent() {
  const { data, loading, error } = useAPI('my-data', myAPI.getData);
  
  if (loading) return <CardSkeleton />;
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{JSON.stringify(data)}</div>;
}
```

---

### 3. Create a Form with Validation

```tsx
import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    try {
      // Submit logic
      toast.success('Form submitted!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
      </div>
      
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

---

### 4. Add a Loading Skeleton

```tsx
import { CardSkeleton, ListSkeleton } from './ui/skeleton';

function MyComponent() {
  const { data, loading } = useAPI('key', fetcher);

  if (loading) {
    return (
      <div className="space-y-6">
        <CardSkeleton />
        <ListSkeleton count={5} />
      </div>
    );
  }

  return <YourContent data={data} />;
}
```

---

### 5. Create a Modal/Dialog

```tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Button } from './ui/button';

function MyModal({ isOpen, onClose, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-6 z-50 max-w-md w-full"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-5 h-5" />
            </button>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Usage
function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <MyModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2 className="text-xl font-bold mb-4">Modal Title</h2>
        <p>Modal content here</p>
      </MyModal>
    </>
  );
}
```

---

### 6. Add a New Route

**In App.tsx**:
```tsx
// Add import
import { MyNewPage } from './components/MyNewPage';

// In renderPage() switch:
case 'my-new-page':
  return <MyNewPage />;
```

**In Sidebar.tsx** (if you want it in menu):
```tsx
const menuItems = [
  // ... existing items
  {
    id: 'my-new-page',
    label: 'My Page',
    icon: YourIcon,
    onClick: () => onNavigate('my-new-page')
  }
];
```

---

### 7. Add to ServicesGrid

**In ServicesGrid.tsx**:
```tsx
const services: Service[] = [
  // ... existing services
  {
    id: 'my-service',
    name: 'My Service',
    description: 'Service description',
    icon: MyIcon,
    image: 'https://images.unsplash.com/...',
    color: 'from-blue-500 to-cyan-500'
  }
];
```

**In App.tsx**:
```tsx
case 'my-service':
  return <MyServiceHub />;
```

---

### 8. Create a Custom Hook

```tsx
// /hooks/useMyHook.ts
import { useState, useEffect } from 'react';

export function useMyHook(param) {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await fetch(`/api/${param}`);
        setState(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [param]);

  return { state, loading };
}

// Usage
function MyComponent() {
  const { state, loading } = useMyHook('value');
  
  if (loading) return <div>Loading...</div>;
  return <div>{state}</div>;
}
```

---

### 9. Add Translation

**In `/locales/translations.ts`**:
```tsx
export const translations = {
  en: {
    mySection: {
      title: 'My Title',
      description: 'My Description'
    }
  },
  ar: {
    mySection: {
      title: 'عنواني',
      description: 'وصفي'
    }
  }
};
```

**Usage**:
```tsx
function MyComponent() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h1>{t('mySection.title')}</h1>
      <p>{t('mySection.description')}</p>
    </div>
  );
}
```

---

### 10. Handle Authentication

```tsx
function MyProtectedPage() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  
  if (!user) {
    return (
      <div className="text-center">
        <p>Please sign in to view this page</p>
        <Button onClick={() => navigate('login')}>Sign In</Button>
      </div>
    );
  }

  return <div>Protected content for {user.email}</div>;
}
```

---

## 🎨 Common Styling Patterns

### Glassmorphism Card
```tsx
<div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
  Content
</div>
```

### Gradient Background
```tsx
<div className="bg-gradient-to-r from-primary to-secondary text-white">
  Content
</div>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => <Card key={item.id} />)}
</div>
```

### Hover Effects
```tsx
<div className="transition-all hover:scale-105 hover:shadow-xl duration-300">
  Content
</div>
```

---

## 🔧 Utility Functions

### Format Date
```tsx
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
```

### Format Currency
```tsx
const formatCurrency = (amount, currency = 'AED') => {
  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: currency
  }).format(amount);
};
```

### Debounce
```tsx
import { useMemo } from 'react';
import debounce from 'lodash/debounce';

const debouncedSearch = useMemo(
  () => debounce((query) => {
    // Search logic
  }, 300),
  []
);
```

---

## 🐛 Common Issues & Solutions

### Issue: Component not re-rendering
**Solution**: Check if you're mutating state directly
```tsx
// ❌ Wrong
state.push(item);

// ✅ Correct
setState([...state, item]);
```

### Issue: useEffect running infinitely
**Solution**: Check dependencies
```tsx
// ❌ Wrong - object created every render
useEffect(() => {
  fetch(data);
}, [{ id: 1 }]);

// ✅ Correct
useEffect(() => {
  fetch(data);
}, [id]);
```

### Issue: Memory leak warning
**Solution**: Cleanup in useEffect
```tsx
useEffect(() => {
  const timer = setTimeout(() => {}, 1000);
  
  return () => clearTimeout(timer);
}, []);
```

---

## 📱 Responsive Design Breakpoints

```tsx
// Tailwind breakpoints
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px

// Usage
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
```

---

## 🎯 Performance Tips

1. **Use React.memo for expensive components**
```tsx
export const MyComponent = memo(function MyComponent({ data }) {
  // Component logic
});
```

2. **Use useCallback for event handlers**
```tsx
const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies]);
```

3. **Use useMemo for calculations**
```tsx
const expensiveValue = useMemo(() => {
  return calculate(data);
}, [data]);
```

4. **Lazy load images**
```tsx
<img src="..." loading="lazy" alt="..." />
```

---

## 🔐 Security Checklist

- [ ] Validate all user inputs
- [ ] Sanitize data before rendering
- [ ] Use HTTPS in production
- [ ] Don't expose API keys in client
- [ ] Implement rate limiting
- [ ] Use Content Security Policy
- [ ] Enable CORS properly
- [ ] Validate on both client and server

---

## 📊 Analytics Events

```tsx
// Track page view
analytics.track('Page View', {
  page: 'Dashboard',
  userId: user?.id
});

// Track user action
analytics.track('Button Click', {
  button: 'Book Ride',
  userId: user?.id
});
```

---

## 🚨 Error Tracking

```tsx
try {
  // Risky operation
} catch (error) {
  console.error('Context about error:', error);
  // Optionally send to error tracking service
  // Sentry.captureException(error);
}
```

---

## 📞 Quick Links

- **Documentation**: `/IMPLEMENTATION_GUIDE.md`
- **Performance**: `/PERFORMANCE_IMPROVEMENTS.md`
- **Review**: `/REVIEW_SUMMARY.md`
- **Supabase Dashboard**: https://app.supabase.com
- **React DevTools**: Browser extension

---

**Last Updated**: January 2026
**Version**: 2.0.0
