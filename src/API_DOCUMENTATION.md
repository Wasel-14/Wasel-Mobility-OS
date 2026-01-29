# 🔑 WASSEL APPLICATION - API KEYS & INTEGRATIONS

## 📋 Complete API Integration Reference

This document contains all the required API keys and integration details for the Wassel application. These are the keys needed for full production functionality.

---

## 🗄️ DATABASE & BACKEND

### **Supabase** (Primary Database & Auth)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
SUPABASE_DB_URL=postgresql://postgres:[password]@db.[project].supabase.co:5432/postgres
```

**Purpose:**
- User authentication (JWT)
- Database operations (PostgreSQL)
- Real-time subscriptions
- File storage
- Edge functions

**Setup:**
1. Create project at https://supabase.com
2. Get URL from Project Settings → API
3. Get keys from Project Settings → API → Project API keys
4. Database URL from Project Settings → Database

**Documentation:** https://supabase.com/docs

---

## 💳 PAYMENT GATEWAYS

### **1. Stripe** (International Cards)
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

**Purpose:**
- Credit/debit card processing
- Subscription billing
- Refunds and disputes
- 3D Secure authentication

**Setup:**
1. Create account at https://stripe.com
2. Go to Developers → API keys
3. Get publishable and secret keys
4. Set up webhooks for payment events

**Documentation:** https://stripe.com/docs/api

---

### **2. CliQ** (Jordan - Instant Bank Transfer)
```env
CLIQ_API_KEY=your-cliq-api-key
CLIQ_MERCHANT_ID=your-merchant-id
CLIQ_API_URL=https://api.cliq.jo/v1
```

**Purpose:**
- Real-time bank transfers in Jordan
- No transaction fees
- Instant settlement
- Mobile/email/ID alias payments

**Setup:**
1. Register with Jordanian bank that supports CliQ
2. Contact bank for merchant API access
3. Get API credentials
4. Test in sandbox environment first

**Supported Banks:**
- Arab Bank
- Bank of Jordan
- Cairo Amman Bank
- Jordan Islamic Bank
- Housing Bank
- All major Jordanian banks

**Documentation:** Contact your bank's API team

---

### **3. Mada** (Saudi Arabia)
```env
MADA_MERCHANT_ID=your-merchant-id
MADA_API_KEY=your-api-key
MADA_API_URL=https://api.mada.com.sa
```

**Purpose:**
- Saudi Arabia local debit card processing
- Required for KSA market
- Lower fees than international cards

**Setup:**
1. Register with Saudi payment processor (HyperPay, PayTabs, etc.)
2. Apply for Mada certification
3. Get API credentials

**Documentation:** https://mada.com.sa

---

### **4. PayTabs** (Middle East Multi-Gateway)
```env
PAYTABS_PROFILE_ID=your-profile-id
PAYTABS_SERVER_KEY=your-server-key
PAYTABS_CLIENT_KEY=your-client-key
PAYTABS_API_URL=https://secure.paytabs.com
```

**Purpose:**
- Multiple payment methods (Mada, Visa, Mastercard, Apple Pay)
- Multi-currency support
- Local payment processing
- STC Pay integration

**Setup:**
1. Register at https://www.paytabs.com
2. Complete KYC verification
3. Get API credentials from dashboard
4. Configure payment methods

**Documentation:** https://site.paytabs.com/en/paytabs-api/

---

### **5. HyperPay** (Regional Gateway)
```env
HYPERPAY_ENTITY_ID=your-entity-id
HYPERPAY_ACCESS_TOKEN=your-access-token
HYPERPAY_API_URL=https://eu-prod.oppwa.com
```

**Purpose:**
- Mada, STC Pay, Apple Pay
- Regional payment processing
- Strong Middle East presence

**Setup:**
1. Register at https://www.hyperpay.com
2. Get onboarded by sales team
3. Obtain API credentials

**Documentation:** https://wordpresshyperpay.docs.oppwa.com/

---

### **6. Tap Payments** (MENA Focused)
```env
TAP_SECRET_KEY=sk_live_xxxxx
TAP_PUBLIC_KEY=pk_live_xxxxx
TAP_API_URL=https://api.tap.company
```

**Purpose:**
- Cards, Apple Pay, Benefit, Fawry
- MENA region specialist
- Easy integration

**Setup:**
1. Register at https://www.tap.company
2. Complete verification
3. Get API keys from dashboard

**Documentation:** https://developers.tap.company/

---

### **7. Fawry** (Egypt)
```env
FAWRY_MERCHANT_CODE=your-merchant-code
FAWRY_SECURITY_KEY=your-security-key
FAWRY_API_URL=https://www.atfawry.com
```

**Purpose:**
- Cash payments at Fawry kiosks
- Egypt market leader
- Wallet and card payments

**Setup:**
1. Contact Fawry sales team
2. Complete merchant registration
3. Get API credentials

**Documentation:** https://developer.fawrystaging.com/

---

### **8. Apple Pay**
```env
APPLE_PAY_MERCHANT_ID=merchant.com.wassel
APPLE_PAY_CERTIFICATE=path/to/cert.pem
```

**Purpose:**
- One-tap secure payments
- iOS/macOS users
- High conversion rates

**Setup:**
1. Apple Developer account required
2. Create Merchant ID
3. Generate payment processing certificate
4. Integrate with payment processor (Stripe/PayTabs)

**Documentation:** https://developer.apple.com/apple-pay/

---

### **9. Google Pay**
```env
GOOGLE_PAY_MERCHANT_ID=your-merchant-id
GOOGLE_PAY_ENVIRONMENT=PRODUCTION
```

**Purpose:**
- Android quick payments
- Wide device support

**Setup:**
1. Register at Google Pay Business Console
2. Get merchant ID
3. Integrate with payment processor

**Documentation:** https://developers.google.com/pay

---

### **10. STC Pay** (Saudi Arabia)
```env
STC_PAY_MERCHANT_ID=your-merchant-id
STC_PAY_API_KEY=your-api-key
```

**Purpose:**
- Popular Saudi mobile wallet
- Large user base in KSA

**Setup:**
1. Contact STC Pay business team
2. Complete merchant onboarding
3. Obtain API credentials

**Documentation:** Contact STC Pay directly

---

### **11. KNET** (Kuwait)
```env
KNET_RESOURCE_KEY=your-resource-key
KNET_MERCHANT_ID=your-merchant-id
```

**Purpose:**
- Kuwait national payment network
- Required for Kuwait market

**Setup:**
1. Work through Kuwait payment processor
2. Complete KNET certification

---

### **12. Benefit** (Bahrain)
```env
BENEFIT_MERCHANT_ID=your-merchant-id
BENEFIT_API_KEY=your-api-key
```

**Purpose:**
- Bahrain national payment network
- Essential for Bahrain market

**Setup:**
1. Contact Benefit or approved processor
2. Complete merchant registration

---

## 🗺️ MAPS & LOCATION

### **Google Maps API**
```env
VITE_GOOGLE_MAPS_API_KEY=AIzaSyxxxxx
```

**APIs to Enable:**
- Maps JavaScript API
- Geocoding API
- Directions API
- Distance Matrix API
- Places API

**Setup:**
1. Go to https://console.cloud.google.com
2. Create new project
3. Enable required APIs
4. Create API key
5. Restrict key to your domain

**Documentation:** https://developers.google.com/maps

---

### **Mapbox** (Alternative/Additional)
```env
VITE_MAPBOX_API_KEY=pk.xxxxx
```

**Purpose:**
- Beautiful custom map styles
- Navigation
- Geocoding

**Setup:**
1. Register at https://www.mapbox.com
2. Get access token
3. Create custom map styles

**Documentation:** https://docs.mapbox.com

---

## 📱 COMMUNICATION

### **Twilio** (SMS, Voice, WhatsApp)
```env
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

**Purpose:**
- SMS notifications
- Voice calls (driver-rider communication)
- WhatsApp messaging
- Phone verification (OTP)

**Setup:**
1. Register at https://www.twilio.com
2. Get Account SID and Auth Token
3. Purchase phone number
4. Set up WhatsApp Business (optional)

**Documentation:** https://www.twilio.com/docs

---

### **SendGrid** (Email)
```env
SENDGRID_API_KEY=SG.xxxxx
SENDGRID_FROM_EMAIL=noreply@wassel.com
SENDGRID_FROM_NAME=Wassel
```

**Purpose:**
- Transactional emails
- Booking confirmations
- Password resets
- Notifications

**Setup:**
1. Register at https://sendgrid.com
2. Verify sender identity
3. Create API key
4. Set up email templates

**Documentation:** https://docs.sendgrid.com

---

### **Firebase Cloud Messaging** (Push Notifications)
```env
FIREBASE_SERVER_KEY=your-server-key
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_APP_ID=your-app-id
```

**Purpose:**
- Push notifications (iOS/Android/Web)
- Real-time alerts

**Setup:**
1. Create Firebase project
2. Add web app
3. Enable Cloud Messaging
4. Get server key and config

**Documentation:** https://firebase.google.com/docs/cloud-messaging

---

## 🤖 AI & ADVANCED FEATURES

### **OpenAI** (Voice Assistant, AI Features)
```env
OPENAI_API_KEY=sk-xxxxx
OPENAI_ORG_ID=org-xxxxx
```

**Purpose:**
- Voice assistant
- Natural language processing
- Smart suggestions
- Customer support bot

**Setup:**
1. Register at https://platform.openai.com
2. Get API key
3. Set usage limits

**Documentation:** https://platform.openai.com/docs

---

### **Google Cloud Speech-to-Text**
```env
GOOGLE_CLOUD_PROJECT_ID=your-project-id
GOOGLE_CLOUD_CREDENTIALS=path/to/credentials.json
```

**Purpose:**
- Voice commands
- Speech recognition
- Multi-language support

**Setup:**
1. Google Cloud Console
2. Enable Speech-to-Text API
3. Create service account
4. Download credentials

**Documentation:** https://cloud.google.com/speech-to-text

---

## 🔒 SECURITY & VERIFICATION

### **reCAPTCHA**
```env
VITE_RECAPTCHA_SITE_KEY=your-site-key
RECAPTCHA_SECRET_KEY=your-secret-key
```

**Purpose:**
- Bot prevention
- Form protection
- Security verification

**Setup:**
1. Register at https://www.google.com/recaptcha
2. Get site and secret keys
3. Choose v2 or v3

**Documentation:** https://developers.google.com/recaptcha

---

### **Auth0** (Alternative Auth - Optional)
```env
AUTH0_DOMAIN=your-domain.auth0.com
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret
```

**Purpose:**
- Advanced authentication
- Social logins
- MFA

**Documentation:** https://auth0.com/docs

---

## 📊 ANALYTICS & MONITORING

### **Google Analytics**
```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Setup:**
1. Create GA4 property
2. Get measurement ID
3. Install gtag.js

**Documentation:** https://developers.google.com/analytics

---

### **Sentry** (Error Tracking)
```env
VITE_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx
SENTRY_AUTH_TOKEN=your-auth-token
```

**Purpose:**
- Error monitoring
- Performance tracking
- Issue alerts

**Setup:**
1. Register at https://sentry.io
2. Create project
3. Get DSN

**Documentation:** https://docs.sentry.io

---

### **LogRocket** (Session Replay)
```env
VITE_LOGROCKET_APP_ID=your-app-id
```

**Purpose:**
- User session recording
- Bug reproduction
- UX insights

**Documentation:** https://docs.logrocket.com

---

## 📁 STORAGE & CDN

### **AWS S3** (File Storage)
```env
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=me-south-1
AWS_S3_BUCKET=wassel-uploads
```

**Purpose:**
- Profile pictures
- Document uploads
- Media storage

**Documentation:** https://aws.amazon.com/s3/

---

### **Cloudflare** (CDN & DDoS Protection)
```env
CLOUDFLARE_API_TOKEN=your-api-token
CLOUDFLARE_ZONE_ID=your-zone-id
```

**Purpose:**
- Content delivery
- DDoS protection
- Performance optimization

**Documentation:** https://developers.cloudflare.com

---

## 🌐 SOCIAL MEDIA INTEGRATION

### **Facebook/Meta**
```env
FACEBOOK_APP_ID=your-app-id
FACEBOOK_APP_SECRET=your-app-secret
```

**Purpose:**
- Social login
- Sharing
- Marketing pixels

---

### **Google OAuth**
```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

**Purpose:**
- Social login
- Calendar integration

---

## 📋 ENVIRONMENT FILE TEMPLATE

Create a `.env` file with all keys:

```env
# ============ DATABASE ============
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_DB_URL=

# ============ PAYMENTS ============
# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# CliQ (Jordan)
CLIQ_API_KEY=
CLIQ_MERCHANT_ID=

# Mada (Saudi Arabia)
MADA_MERCHANT_ID=
MADA_API_KEY=

# PayTabs
PAYTABS_PROFILE_ID=
PAYTABS_SERVER_KEY=
PAYTABS_CLIENT_KEY=

# HyperPay
HYPERPAY_ENTITY_ID=
HYPERPAY_ACCESS_TOKEN=

# Tap Payments
TAP_SECRET_KEY=
TAP_PUBLIC_KEY=

# STC Pay
STC_PAY_MERCHANT_ID=
STC_PAY_API_KEY=

# ============ MAPS ============
VITE_GOOGLE_MAPS_API_KEY=
VITE_MAPBOX_API_KEY=

# ============ COMMUNICATION ============
# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
TWILIO_WHATSAPP_NUMBER=

# SendGrid
SENDGRID_API_KEY=
SENDGRID_FROM_EMAIL=
SENDGRID_FROM_NAME=

# Firebase
FIREBASE_SERVER_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_APP_ID=

# ============ AI ============
OPENAI_API_KEY=
OPENAI_ORG_ID=

# ============ SECURITY ============
VITE_RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=

# ============ ANALYTICS ============
VITE_GA_MEASUREMENT_ID=
VITE_SENTRY_DSN=
VITE_LOGROCKET_APP_ID=

# ============ STORAGE ============
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
AWS_S3_BUCKET=

# ============ SOCIAL AUTH ============
FACEBOOK_APP_ID=
FACEBOOK_APP_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

## 🚀 DEPLOYMENT CHECKLIST

### Before Production:
- [ ] All API keys obtained and tested in sandbox/test mode
- [ ] Environment variables set on hosting platform
- [ ] Webhook endpoints configured
- [ ] SSL certificate installed
- [ ] Domain DNS configured
- [ ] Payment processor merchant accounts approved
- [ ] SMS/Email sender identities verified
- [ ] Map API billing enabled
- [ ] Analytics tracking codes added
- [ ] Error monitoring configured
- [ ] CDN configured
- [ ] Backup strategy in place

### Production API Security:
- ✅ Use environment variables (never commit keys)
- ✅ Restrict API keys by domain/IP
- ✅ Enable webhook signature verification
- ✅ Use HTTPS only
- ✅ Implement rate limiting
- ✅ Monitor API usage
- ✅ Set up billing alerts
- ✅ Regular key rotation
- ✅ Separate dev/staging/production keys

---

## 📞 SUPPORT CONTACTS

**Stripe:** https://support.stripe.com
**Twilio:** https://www.twilio.com/help
**SendGrid:** https://support.sendgrid.com
**Google Cloud:** https://cloud.google.com/support
**Supabase:** https://supabase.com/support
**PayTabs:** support@paytabs.com
**HyperPay:** support@hyperpay.com

---

## 📝 NOTES

1. **Cost Estimates:**
   - Stripe: 2.9% + $0.30 per transaction
   - Twilio: ~$0.0075 per SMS, ~$0.013/min voice
   - SendGrid: Free up to 100 emails/day
   - Google Maps: $7 per 1000 requests (with free tier)
   - Supabase: Free tier available, Pro at $25/month

2. **Priority Setup Order:**
   1. Supabase (core database)
   2. Stripe (payments)
   3. Google Maps (essential for rides)
   4. Twilio (communication)
   5. CliQ/Mada (regional payments)
   6. Other services as needed

3. **Testing:**
   - Use sandbox/test modes for all payment gateways
   - Test SMS with your own number first
   - Verify map geocoding accuracy in target regions
   - Test all user flows end-to-end

---

*Last Updated: January 28, 2026*
*For Wassel Application v2.0.0*
