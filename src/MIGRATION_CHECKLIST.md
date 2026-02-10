# 🚀 MIGRATION CHECKLIST - UPGRADING TO 10/10

## ✅ PRE-MIGRATION CHECKLIST

- [ ] **Backup your current code**
  ```bash
  git commit -am "Backup before world-class refactor"
  git branch backup-pre-refactor
  ```

- [ ] **Backup your database**
  ```bash
  # In Supabase Dashboard: Database > Backups > Create Backup
  ```

- [ ] **Review all new files created**
  - `/routes.tsx`
  - `/layouts/`
  - `/types/index.ts`
  - `/supabase/migrations/20260210_complete_schema.sql`
  - `/components/optimized/`
  - `/components/index.ts` and sub-indexes
  - `/hooks/index.ts`

---

## 📦 STEP 1: INSTALL DEPENDENCIES (IF NEEDED)

```bash
# All required packages are already in package.json
# But verify react-router is installed:
npm install react-router@^6.20.0

# Run to ensure everything is up to date
npm install
```

---

## 🗄️ STEP 2: DATABASE MIGRATION

### Option A: Using Supabase CLI (Recommended)
```bash
# 1. Login to Supabase
npx supabase login

# 2. Link to your project
npx supabase link --project-ref your-project-ref

# 3. Apply migration
npx supabase db push
```

### Option B: Manual Migration
```bash
# 1. Go to Supabase Dashboard
# 2. Navigate to SQL Editor
# 3. Copy contents of /supabase/migrations/20260210_complete_schema.sql
# 4. Paste and click "Run"
# 5. Verify all tables created: Database > Tables
```

### Verification:
```sql
-- Run this query to verify tables exist:
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Should see:
-- bookings, favorites, messages, notifications,
-- profiles, reported_content, reviews, transactions, trips
```

---

## 🔄 STEP 3: DATA MIGRATION (KV Store → Postgres)

### Important: Migrate Existing Data

If you have existing data in KV store, run this migration script:

```typescript
// Create file: /scripts/migrate-kv-to-postgres.ts

import { createClient } from '@supabase/supabase-js';
import * as kv from '../supabase/functions/server/kv_store';

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

async function migrateProfiles() {
  console.log('Migrating profiles...');
  const profiles = await kv.getByPrefix('profile:');
  
  for (const profile of profiles) {
    const { error } = await supabase
      .from('profiles')
      .upsert(profile, { onConflict: 'id' });
    
    if (error) console.error('Profile migration error:', error);
  }
  
  console.log(`Migrated ${profiles.length} profiles`);
}

async function migrateTrips() {
  console.log('Migrating trips...');
  const trips = await kv.getByPrefix('trip:');
  
  for (const trip of trips) {
    const { error } = await supabase
      .from('trips')
      .upsert(trip, { onConflict: 'id' });
    
    if (error) console.error('Trip migration error:', error);
  }
  
  console.log(`Migrated ${trips.length} trips`);
}

// Add similar functions for bookings, messages, etc.

async function main() {
  await migrateProfiles();
  await migrateTrips();
  // Add other migrations...
  console.log('Migration complete!');
}

main();
```

Run migration:
```bash
npx tsx scripts/migrate-kv-to-postgres.ts
```

---

## 🔧 STEP 4: UPDATE BACKEND CODE

### Update `/supabase/functions/server/index.tsx`:

Replace KV store calls with direct Postgres queries:

```typescript
// OLD (KV Store)
const profile = await kv.get(`profile:${userId}`);

// NEW (Postgres)
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', userId)
  .single();
```

### Quick replacements:

```typescript
// Profiles
await kv.get(`profile:${id}`) 
→ await supabase.from('profiles').select('*').eq('id', id).single()

// Trips
await kv.getByPrefix('trip:') 
→ await supabase.from('trips').select('*')

// Bookings
await kv.set(bookingId, booking) 
→ await supabase.from('bookings').insert(booking)

// Messages
await kv.getByPrefix('message:')
→ await supabase.from('messages').select('*').order('created_at', { ascending: false })
```

---

## 🎨 STEP 5: UPDATE FRONTEND IMPORTS

### Update component imports to use barrel exports:

```typescript
// BEFORE (Many individual imports)
import { Dashboard } from './components/Dashboard';
import { FindRide } from './components/FindRide';
import { OfferRide } from './components/OfferRide';

// AFTER (Grouped imports)
import { Dashboard, FindRide, OfferRide } from './components';
```

### Update navigation code:

```typescript
// BEFORE (State-based)
const [currentPage, setCurrentPage] = useState('dashboard');
<Button onClick={() => setCurrentPage('find-ride')} />

// AFTER (URL-based)
import { useNavigate } from 'react-router';
const navigate = useNavigate();
<Button onClick={() => navigate('/app/find-ride')} />
```

---

## 🔍 STEP 6: ADD TYPE IMPORTS

Update files to use the new type system:

```typescript
// Add at top of files
import type { Trip, Booking, Profile, Message } from '@/types';

// or
import type { Trip, Booking, Profile, Message } from '../types';

// Use in component props
interface FindRideProps {
  trips: Trip[];
  onBook: (booking: Booking) => void;
}
```

---

## ✅ STEP 7: TESTING & VERIFICATION

### 1. Type Check
```bash
npm run type-check
# Should pass with no errors
```

### 2. Build Check
```bash
npm run build
# Should complete successfully
```

### 3. Run Tests
```bash
npm test
# All tests should pass
```

### 4. Development Server
```bash
npm run dev
# Navigate to http://localhost:5173
```

### 5. Manual Testing Checklist:
- [ ] Landing page loads
- [ ] Login works (Email/Password)
- [ ] OAuth login works (Google/Facebook)
- [ ] Navigation between pages works
- [ ] URL changes when navigating
- [ ] Browser back/forward buttons work
- [ ] Protected routes redirect to auth
- [ ] Trips can be created
- [ ] Bookings can be made
- [ ] Messages can be sent
- [ ] Notifications appear
- [ ] Profile updates save

---

## 🐛 TROUBLESHOOTING

### Issue: "Cannot find module '@/types'"

**Solution:** Update `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Issue: "router is undefined"

**Solution:** Ensure `routes.tsx` exists and exports `router`:
```typescript
// routes.tsx
export const router = createBrowserRouter([...]);
```

### Issue: Database migration fails

**Solution:**
1. Check Supabase connection
2. Verify you're using SERVICE_ROLE_KEY (not ANON_KEY)
3. Try running one table at a time
4. Check PostgreSQL logs in Supabase Dashboard

### Issue: Navigation not working

**Solution:**
1. Verify `RouterProvider` is in `App.tsx`
2. Check `routes.tsx` has all routes
3. Ensure using `useNavigate()` hook, not state

### Issue: Components not lazy loading

**Solution:**
1. Verify `React.lazy()` syntax:
```typescript
const Component = lazy(() => import('./Component').then(m => ({ default: m.Component })));
```
2. Ensure `<Suspense>` wraps lazy components

---

## 🎉 POST-MIGRATION CHECKLIST

- [ ] All pages accessible via URL
- [ ] Browser back/forward works
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Database queries working
- [ ] All CRUD operations functional
- [ ] Performance metrics look good
- [ ] Mobile responsive still works
- [ ] Lighthouse scores maintained

---

## 📊 EXPECTED IMPROVEMENTS

### Before:
- App.tsx: 354 lines
- Manual navigation state
- KV store queries
- Some `any` types
- Limited memoization

### After:
- App.tsx: 15 lines ✨
- React Router navigation ✨
- Postgres with RLS ✨
- Zero `any` types ✨
- Comprehensive memoization ✨

---

## 🆘 NEED HELP?

### Common Files to Check:
1. `/App.tsx` - Should be ~15 lines with RouterProvider
2. `/routes.tsx` - All routes defined
3. `/layouts/RootLayout.tsx` - Authenticated layout
4. `/types/index.ts` - Type definitions
5. `/supabase/functions/server/index.tsx` - Backend API

### Debug Commands:
```bash
# Check for type errors
npm run type-check

# Check for linting issues
npm run lint

# View bundle analysis
npm run build && npm run analyze

# Performance testing
npm run performance
```

---

## 🎯 SUCCESS CRITERIA

You know the migration is successful when:

✅ App loads without errors
✅ URL changes when navigating
✅ TypeScript has zero errors
✅ Database queries return data
✅ All features still work
✅ Performance metrics maintained or improved
✅ All tests pass

---

## 📞 ROLLBACK PROCEDURE (If Needed)

If something goes wrong:

```bash
# 1. Restore code
git checkout backup-pre-refactor

# 2. Restore database (Supabase Dashboard)
# Database > Backups > Restore

# 3. Rebuild
npm install
npm run build

# 4. Test
npm run dev
```

---

**Good luck with your migration to world-class architecture!** 🚀

---

**Document Version:** 1.0
**Last Updated:** February 10, 2026
**Status:** Ready for Production
