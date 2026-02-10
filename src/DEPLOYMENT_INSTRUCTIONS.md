# 🚀 Wassel Deployment Instructions

## Quick Deploy Options

Wassel can be deployed to multiple platforms. Choose one:

---

## Option 1: Vercel (Recommended) ⚡

### Why Vercel?
- ✅ Zero-config deployment
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Perfect for React/Vite apps
- ✅ Free tier available

### Steps:

#### 1. Install Vercel CLI
```bash
npm install -g vercel
```

#### 2. Login to Vercel
```bash
vercel login
```

#### 3. Configure Environment Variables

Create a file called `.env.production` (DO NOT commit this):

```bash
VITE_SUPABASE_URL=https://hmbsoybwsompdecpdtxw.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key_here
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_key_here
VITE_TWILIO_ACCOUNT_SID=your_twilio_sid_here
VITE_FIREBASE_API_KEY=your_firebase_key_here
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

#### 4. Add Environment Variables to Vercel

**Option A: Via CLI**
```bash
vercel env add VITE_SUPABASE_URL
# Paste your value when prompted
# Repeat for each variable
```

**Option B: Via Dashboard**
1. Go to https://vercel.com/dashboard
2. Select your project
3. Go to Settings > Environment Variables
4. Add each variable from `.env.production`

#### 5. Deploy to Preview
```bash
vercel
```

This creates a preview deployment. Test it thoroughly!

#### 6. Deploy to Production
```bash
vercel --prod
```

#### 7. Configure Custom Domain (Optional)
```bash
vercel domains add wassel.ae
```

Or configure in Vercel Dashboard > Domains

### ✅ Vercel Checklist
- [ ] Vercel CLI installed
- [ ] Logged into Vercel
- [ ] All environment variables added
- [ ] Preview deployment tested
- [ ] Production deployment successful
- [ ] Custom domain configured (optional)
- [ ] HTTPS working
- [ ] All integrations tested on production URL

---

## Option 2: Netlify 🌐

### Why Netlify?
- ✅ Simple drag-and-drop deployment
- ✅ Automatic HTTPS
- ✅ Built-in forms and functions
- ✅ Free tier available

### Steps:

#### 1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### 2. Login to Netlify
```bash
netlify login
```

#### 3. Initialize Project
```bash
netlify init
```

Follow the prompts:
- Create & configure a new site
- Choose team
- Site name: `wassel-app`
- Build command: `npm run build`
- Publish directory: `dist`

#### 4. Add Environment Variables

**Via CLI:**
```bash
netlify env:set VITE_SUPABASE_URL "https://hmbsoybwsompdecpdtxw.supabase.co"
netlify env:set VITE_SUPABASE_ANON_KEY "your_key_here"
netlify env:set VITE_GOOGLE_MAPS_API_KEY "your_key_here"
netlify env:set VITE_STRIPE_PUBLISHABLE_KEY "your_key_here"
netlify env:set VITE_TWILIO_ACCOUNT_SID "your_sid_here"
netlify env:set VITE_FIREBASE_API_KEY "your_key_here"
netlify env:set VITE_FIREBASE_PROJECT_ID "your_project_id"
netlify env:set VITE_FIREBASE_MESSAGING_SENDER_ID "your_sender_id"
netlify env:set VITE_FIREBASE_APP_ID "your_app_id"
```

**Via Dashboard:**
1. Go to https://app.netlify.com
2. Select your site
3. Site settings > Build & deploy > Environment
4. Add each variable

#### 5. Deploy
```bash
netlify deploy --prod
```

#### 6. Configure Custom Domain (Optional)
```bash
netlify domains:add wassel.ae
```

### ✅ Netlify Checklist
- [ ] Netlify CLI installed
- [ ] Logged into Netlify
- [ ] Project initialized
- [ ] All environment variables added
- [ ] Production deployment successful
- [ ] Custom domain configured (optional)
- [ ] HTTPS working
- [ ] All integrations tested on production URL

---

## Option 3: AWS Amplify ☁️

### Why AWS Amplify?
- ✅ Full AWS integration
- ✅ Scalable infrastructure
- ✅ Advanced monitoring
- ✅ CI/CD built-in

### Steps:

#### 1. Install AWS Amplify CLI
```bash
npm install -g @aws-amplify/cli
```

#### 2. Configure AWS Credentials
```bash
amplify configure
```

Follow prompts to set up AWS IAM user.

#### 3. Initialize Amplify
```bash
amplify init
```

Prompts:
- Project name: `wassel`
- Environment: `production`
- Default editor: (your choice)
- App type: `javascript`
- Framework: `react`
- Source directory: `src`
- Distribution directory: `dist`
- Build command: `npm run build`
- Start command: `npm run dev`

#### 4. Add Hosting
```bash
amplify add hosting
```

Choose:
- Hosting with Amplify Console
- Manual deployment

#### 5. Configure Environment Variables

Create `.env.production`:
```bash
VITE_SUPABASE_URL=https://hmbsoybwsompdecpdtxw.supabase.co
VITE_SUPABASE_ANON_KEY=your_key_here
# ... all other variables
```

Then in AWS Console:
1. Go to AWS Amplify Console
2. Select your app
3. Environment variables
4. Add each variable

#### 6. Deploy
```bash
amplify publish
```

### ✅ AWS Amplify Checklist
- [ ] AWS account created
- [ ] Amplify CLI installed
- [ ] AWS credentials configured
- [ ] Project initialized
- [ ] Hosting configured
- [ ] Environment variables added
- [ ] Production deployment successful
- [ ] Custom domain configured (optional)
- [ ] CloudFront CDN working
- [ ] HTTPS working

---

## Post-Deployment Checklist

### 1. Verify Deployment
- [ ] Site loads without errors
- [ ] All pages accessible
- [ ] No console errors
- [ ] Images loading correctly
- [ ] Routing works (refresh on any page)

### 2. Test Integrations
- [ ] Google Maps displays correctly
- [ ] Search/autocomplete works
- [ ] Stripe payment form appears
- [ ] Test payment succeeds (use test card)
- [ ] SMS verification sends (test number)
- [ ] Push notifications work
- [ ] User registration works
- [ ] Login/logout works

### 3. Performance Check
- [ ] Run Lighthouse audit (target: 90+ score)
- [ ] Check page load time (< 3 seconds)
- [ ] Test on mobile devices
- [ ] Test on slow network (3G)

### 4. Security Check
- [ ] HTTPS enabled and working
- [ ] Security headers present
- [ ] No console warnings
- [ ] API keys not exposed in frontend
- [ ] CORS configured correctly

### 5. Monitoring Setup
- [ ] Set up Sentry for error tracking
- [ ] Configure uptime monitoring
- [ ] Set up analytics (Google Analytics/Mixpanel)
- [ ] Configure alert notifications

### 6. DNS Configuration (Custom Domain)

If using custom domain (e.g., wassel.ae):

**For Vercel:**
```bash
vercel domains add wassel.ae
```
Then add these DNS records at your domain registrar:
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Netlify:**
```bash
netlify domains:add wassel.ae
```
Then add these DNS records:
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME  
Name: www
Value: [your-site].netlify.app
```

---

## Environment Variables Reference

### Required (Production)
```bash
# Supabase (Database & Auth)
VITE_SUPABASE_URL=https://hmbsoybwsompdecpdtxw.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Google Maps (Required for core functionality)
VITE_GOOGLE_MAPS_API_KEY=AIzaSy...

# Stripe (Payments)
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_... # Use pk_live_ for production

# Twilio (SMS)
VITE_TWILIO_ACCOUNT_SID=AC...

# Firebase (Push Notifications)
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_PROJECT_ID=wassel-app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### Optional (Enhanced Features)
```bash
# Analytics
VITE_MIXPANEL_TOKEN=abc123...

# Error Tracking
VITE_SENTRY_DSN=https://...@sentry.io/...

# Environment
VITE_APP_ENV=production
```

---

## CI/CD Setup (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
          VITE_GOOGLE_MAPS_API_KEY: ${{ secrets.VITE_GOOGLE_MAPS_API_KEY }}
          VITE_STRIPE_PUBLISHABLE_KEY: ${{ secrets.VITE_STRIPE_PUBLISHABLE_KEY }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

Add secrets to GitHub:
1. Go to Repository > Settings > Secrets and variables > Actions
2. Add each secret (VERCEL_TOKEN, etc.)

---

## Rollback Plan

If deployment fails or issues arise:

### Vercel Rollback
```bash
# List deployments
vercel ls

# Promote previous deployment
vercel promote [deployment-url]
```

### Netlify Rollback
1. Go to Deploys tab in Netlify Dashboard
2. Find previous working deployment
3. Click "Publish deploy"

### Manual Rollback
```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Redeploy
vercel --prod  # or netlify deploy --prod
```

---

## Support & Troubleshooting

### Common Issues

**Issue: Build fails with "Cannot find module"**
- Solution: Run `npm install` locally, ensure all dependencies in package.json

**Issue: Environment variables not working**
- Solution: Ensure variables start with `VITE_` prefix
- Rebuild after adding variables

**Issue: 404 on page refresh**
- Solution: Check redirect rules in vercel.json/netlify.toml
- Ensure SPA routing configured

**Issue: Google Maps not loading**
- Solution: Check API key restrictions in Google Cloud Console
- Add production domain to allowed domains

**Issue: Stripe payments failing**
- Solution: Ensure using `pk_live_` key for production
- Check Stripe webhook configuration

---

## Contact

**Technical Support**: tech@wassel.ae  
**Emergency Hotline**: +971 50 XXX XXXX

---

**Last Updated**: February 4, 2026  
**Version**: 1.0.0
