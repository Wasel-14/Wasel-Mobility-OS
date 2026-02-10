# ✅ WASSEL APP - STARTUP CHECKLIST

Use this checklist to verify the app is ready to run.

## 📦 Pre-Flight Check (Before npm install)

- [ ] Node.js installed (v18 or higher)
  ```bash
  node --version  # Should show v18.x.x or higher
  ```

- [ ] npm installed (v9 or higher)
  ```bash
  npm --version   # Should show 9.x.x or higher
  ```

- [ ] Terminal/Command Prompt open in project directory
  ```bash
  pwd  # Should show /path/to/wassel-app
  ```

## 📋 File Verification (Automated)

Run the diagnostic tool:
```bash
npm run diagnose
```

Or manually check these files exist:

- [ ] `index.html` - HTML entry point
- [ ] `main.tsx` - React bootstrap
- [ ] `App.tsx` - Main app component
- [ ] `vite.config.ts` - Vite configuration
- [ ] `tsconfig.json` - TypeScript configuration
- [ ] `package.json` - Dependencies list
- [ ] `.env` - Environment variables
- [ ] `styles/globals.css` - Global styles

## 🔐 Environment Variables Check

Open `.env` and verify these variables are present and have values:

- [ ] `VITE_GOOGLE_MAPS_API_KEY=` (starts with AIzaSy...)
- [ ] `VITE_STRIPE_PUBLISHABLE_KEY=` (starts with pk_live_...)
- [ ] `VITE_SUPABASE_ANON_KEY=` (starts with eyJhbGci...)
- [ ] `VITE_GOOGLE_CLIENT_ID=` (ends with .apps.googleusercontent.com)

## 📦 Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```
   
   Expected output:
   ```
   added XXX packages in XXs
   ```

2. **Verify Installation**
   Check that `node_modules` folder was created:
   ```bash
   ls -la node_modules  # Mac/Linux
   dir node_modules     # Windows
   ```

3. **Run Diagnostics** (Optional but Recommended)
   ```bash
   npm run diagnose
   ```
   
   Should show all green checkmarks (✅)

## 🚀 Start the App

1. **Start Development Server**
   ```bash
   npm run dev
   ```

2. **Expected Output**
   ```
   VITE v5.0.8  ready in 450 ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

3. **Open in Browser**
   - Navigate to: http://localhost:5173
   - Should see Wassel landing page
   - No blank screen

## ✅ Post-Start Verification

### Browser Tests (Open DevTools: F12 or Cmd+Opt+I)

**Console Check:**
- [ ] No red errors in console
- [ ] Should see: "🚀 Wassel App" banner
- [ ] Should see: "✅ Wassel app started successfully"
- [ ] Environment variables show as configured

**Visual Check:**
- [ ] Landing page loads (not blank)
- [ ] Wassel logo/branding visible
- [ ] "Sign In" button visible
- [ ] "Get Started" button visible
- [ ] Language switcher visible (EN/AR)

**Interaction Check:**
- [ ] Click language switcher - should toggle EN ⇄ AR
- [ ] Click "Get Started" - should show signup form
- [ ] Click "Sign In" - should show login form

### Debug Helper Check

In browser console, run:
```javascript
wasselDebug.help()
```

Should see list of available debug commands.

### Environment Variables Check

In browser console, run:
```javascript
wasselDebug.checkEnv()
```

Should show table with all variables as `true`.

## 🧪 Feature Tests (Optional)

### Test 1: Authentication
- [ ] Click "Get Started"
- [ ] Fill in email, password, name
- [ ] Click "Sign Up"
- [ ] Should redirect to dashboard

### Test 2: Google Maps
- [ ] Sign in
- [ ] Navigate to "Find Ride"
- [ ] Map should load (Google Maps, not Leaflet)
- [ ] Can click on map to select location

### Test 3: Stripe Integration
- [ ] Navigate to any service with payment
- [ ] Should see Stripe card input fields
- [ ] Should see "Powered by Stripe" branding

## ❌ Troubleshooting Checklist

If app doesn't load, try these in order:

### Step 1: Basic Fixes
- [ ] Hard refresh browser: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- [ ] Clear browser cache and reload
- [ ] Try different browser (Chrome, Firefox, Safari)

### Step 2: Clear Local Data
In browser console:
```javascript
localStorage.clear();
sessionStorage.clear();
window.location.reload();
```

### Step 3: Restart Dev Server
```bash
# Stop server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

### Step 4: Reinstall Dependencies
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm run dev
```

### Step 5: Check for Port Conflicts
```bash
# Mac/Linux
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :5173
# Note the PID and kill it in Task Manager
```

### Step 6: Verify File Integrity
```bash
npm run diagnose
```

Should show all green checkmarks. If not, recreate missing files.

## 🆘 Still Not Working?

1. **Check Browser Console**
   - Open DevTools (F12)
   - Go to Console tab
   - Copy the first red error message

2. **Run Full Diagnostic**
   ```bash
   npm run diagnose > diagnostic-output.txt
   ```
   Save the output for troubleshooting.

3. **Check Terminal Output**
   - Look for errors in terminal where `npm run dev` is running
   - Copy any error messages

4. **Review Documentation**
   - Read: `LOADING_FIXED_V2.md`
   - Read: `START_HERE.md`

5. **Contact Support**
   Email: support@wassel.com
   Include:
   - Operating system and version
   - Node.js version (`node --version`)
   - npm version (`npm --version`)
   - Browser and version
   - Error messages from console
   - Output from `npm run diagnose`

## 📊 Success Metrics

Your app is working correctly if:

- ✅ Dev server starts without errors
- ✅ Browser opens to landing page (not blank)
- ✅ No console errors (red text)
- ✅ Can interact with buttons and forms
- ✅ Language toggle works
- ✅ `wasselDebug.checkEnv()` shows all true
- ✅ `wasselDebug.testIntegrations()` shows connections

## 🎉 Ready for Development!

Once all checks pass:

- ✅ Core app is working
- ✅ All integrations configured
- ✅ Development environment ready
- ✅ Can start building features

**Platform Status**: 85% Complete

**Next Steps**:
1. Driver recruitment (0 → 50 drivers)
2. Complete Twilio SMS integration
3. Complete SendGrid email integration
4. Beta testing with users

---

**Last Updated**: January 29, 2026
**App Version**: 2.0.0
**Status**: ✅ Operational
