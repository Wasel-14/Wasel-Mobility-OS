# ⚡ QUICK START - WASSEL APP

## 🎯 3 Commands to Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Check for issues
npm run diagnose

# 3. Start the app
npm run dev
```

## ✅ What Should Happen

After running `npm run dev`, you should see:

```
VITE v5.0.8  ready in 450 ms

➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser.

## 🎉 Success Indicators

- ✅ Wassel landing page appears
- ✅ No red errors in browser console (F12)
- ✅ "Sign In" and "Get Started" buttons visible
- ✅ Language switcher (EN/AR) works

## ❌ If Something Goes Wrong

### Blank Screen?
1. Open browser console (F12)
2. Look for the first red error
3. Try: `localStorage.clear()` then reload

### Environment Variable Errors?
```bash
# Check .env file exists
cat .env

# Should show VITE_* variables
# If missing or empty, restart dev server:
# Press Ctrl+C, then: npm run dev
```

### Port Already in Use?
```bash
# Mac/Linux: Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Windows: Use Task Manager or run:
netstat -ano | findstr :5173
# Then kill the PID
```

### Module Not Found?
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 🔍 Quick Diagnosis

Run this command to auto-detect issues:
```bash
npm run diagnose
```

It will check:
- ✓ Required files exist
- ✓ Dependencies installed
- ✓ Environment variables configured
- ✓ TypeScript setup correct
- ✓ Port available

## 📞 Still Stuck?

1. Read full guide: `LOADING_FIXED_V2.md`
2. Check browser console for errors
3. Run `npm run diagnose`
4. Email: support@wassel.com

## 🚀 You're Ready!

Your Wassel app is configured and ready to run.

**Platform Status**: 85% Complete
- ✅ Core app working
- ✅ Google Maps integrated
- ✅ Stripe payments ready
- ✅ Supabase connected
- 🔄 Driver recruitment needed (0 drivers)

**Just run**: `npm install && npm run dev`
