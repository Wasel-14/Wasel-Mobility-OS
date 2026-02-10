# 🔐 GOOGLE & FACEBOOK OAUTH SETUP GUIDE

## 📋 Overview

This guide will help you set up Google and Facebook OAuth login for your Wassel Super App.

**Status:** ✅ Code Implementation Complete  
**Next Step:** Configure OAuth providers in Supabase Dashboard

---

## 🚀 QUICK START

### Prerequisites
- ✅ Supabase project created
- ✅ Wassel app deployed (or running locally)
- ✅ Access to Supabase dashboard
- ⏳ Google Cloud Console account (for Google login)
- ⏳ Meta for Developers account (for Facebook login)

---

## 🔵 GOOGLE OAUTH SETUP

### Step 1: Create Google OAuth Credentials

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create or Select Project**
   - Click "Select a project" → "New Project"
   - Name: "Wassel App"
   - Click "Create"

3. **Enable Google+ API**
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API"
   - Click "Enable"

4. **Create OAuth Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: "Web application"
   - Name: "Wassel Web Client"

5. **Configure Authorized Redirect URIs**
   
   Add these URLs (replace `YOUR_PROJECT_ID` with your actual Supabase project ID):
   
   ```
   https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
   ```
   
   For local development, also add:
   ```
   http://localhost:54321/auth/v1/callback
   ```

6. **Save Credentials**
   - Copy the **Client ID**
   - Copy the **Client Secret**
   - You'll need these for Supabase

---

### Step 2: Configure Google in Supabase

1. **Open Supabase Dashboard**
   - Go to: https://app.supabase.com/
   - Select your Wassel project

2. **Navigate to Authentication**
   - Click "Authentication" in left sidebar
   - Click "Providers"

3. **Enable Google Provider**
   - Find "Google" in the list
   - Toggle "Enable Sign in with Google" to ON

4. **Enter Google Credentials**
   - **Client ID**: Paste from Google Cloud Console
   - **Client Secret**: Paste from Google Cloud Console

5. **Configure Redirect URL**
   - The redirect URL is shown in Supabase
   - Make sure it matches what you added in Google Cloud Console:
   ```
   https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
   ```

6. **Save Configuration**
   - Click "Save"

---

## 🔴 FACEBOOK OAUTH SETUP

### Step 1: Create Facebook App

1. **Go to Meta for Developers**
   - Visit: https://developers.facebook.com/

2. **Create App**
   - Click "My Apps" → "Create App"
   - Use case: "Authenticate and request data from users with Facebook Login"
   - App type: "Consumer"
   - Click "Next"

3. **App Details**
   - App name: "Wassel"
   - App contact email: your-email@example.com
   - Click "Create App"

4. **Add Facebook Login Product**
   - From dashboard, click "Add Product"
   - Find "Facebook Login" → Click "Set Up"

5. **Configure Facebook Login**
   - Click "Settings" under Facebook Login
   - **Valid OAuth Redirect URIs**: Add (replace `YOUR_PROJECT_ID`):
   ```
   https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
   ```
   
   For local development:
   ```
   http://localhost:54321/auth/v1/callback
   ```

6. **Get App Credentials**
   - Go to "Settings" → "Basic"
   - Copy **App ID**
   - Click "Show" next to **App Secret** and copy it

7. **Make App Live**
   - Toggle app from "Development" to "Live" mode
   - Complete the required information
   - Submit for review if needed

---

### Step 2: Configure Facebook in Supabase

1. **Open Supabase Dashboard**
   - Go to: https://app.supabase.com/
   - Select your Wassel project

2. **Navigate to Authentication**
   - Click "Authentication" in left sidebar
   - Click "Providers"

3. **Enable Facebook Provider**
   - Find "Facebook" in the list
   - Toggle "Enable Sign in with Facebook" to ON

4. **Enter Facebook Credentials**
   - **Facebook Client ID**: Paste App ID from Facebook
   - **Facebook Client Secret**: Paste App Secret from Facebook

5. **Configure Redirect URL**
   - Copy the redirect URL shown in Supabase
   - Make sure it matches what you added in Facebook App settings

6. **Save Configuration**
   - Click "Save"

---

## ✅ VERIFICATION CHECKLIST

### Google OAuth ✓
- [ ] Google Cloud project created
- [ ] OAuth client ID created
- [ ] Redirect URIs configured in Google
- [ ] Client ID & Secret copied
- [ ] Google provider enabled in Supabase
- [ ] Credentials entered in Supabase
- [ ] Configuration saved

### Facebook OAuth ✓
- [ ] Facebook App created
- [ ] Facebook Login product added
- [ ] Redirect URIs configured in Facebook
- [ ] App ID & Secret copied
- [ ] Facebook provider enabled in Supabase
- [ ] Credentials entered in Supabase
- [ ] App set to Live mode
- [ ] Configuration saved

---

## 🧪 TESTING

### Test Google Login

1. Open your Wassel app
2. Click "Sign Up" or "Log In"
3. Click "Google" button
4. You should be redirected to Google login
5. Select your Google account
6. Grant permissions
7. You should be redirected back and logged in

**Expected Console Output:**
```
Initiating Google OAuth sign-in...
Google OAuth initiated successfully
Auth state changed: SIGNED_IN
```

### Test Facebook Login

1. Open your Wassel app
2. Click "Sign Up" or "Log In"
3. Click "Facebook" button
4. You should be redirected to Facebook login
5. Enter Facebook credentials
6. Grant permissions
7. You should be redirected back and logged in

**Expected Console Output:**
```
Initiating Facebook OAuth sign-in...
Facebook OAuth initiated successfully
Auth state changed: SIGNED_IN
```

---

## 🚨 TROUBLESHOOTING

### Error: "Provider not enabled"

**Problem:** OAuth provider not configured in Supabase

**Solution:**
1. Go to Supabase Dashboard → Authentication → Providers
2. Find Google or Facebook
3. Toggle to enable
4. Enter credentials
5. Save

---

### Error: "Redirect URI mismatch"

**Problem:** Redirect URL doesn't match what's configured

**Solution:**

**For Google:**
1. Go to Google Cloud Console → Credentials
2. Edit OAuth Client ID
3. Add the exact redirect URL from Supabase:
   ```
   https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
   ```

**For Facebook:**
1. Go to Facebook App → Products → Facebook Login → Settings
2. Add the exact redirect URL from Supabase:
   ```
   https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
   ```

---

### Error: "Invalid client"

**Problem:** Client ID or Secret is incorrect

**Solution:**
1. Re-copy credentials from Google/Facebook
2. Paste into Supabase (no extra spaces)
3. Save and try again

---

### Login works but user not created

**Problem:** OAuth login succeeds but profile not created

**Solution:**
The app automatically handles this! When users sign in with OAuth:
1. Supabase creates the auth user
2. Our app detects the new user in `onAuthStateChange`
3. Profile is created automatically via `fetchProfile()`

If profile creation fails, check:
1. Server is running
2. `/profile` endpoint exists
3. Database table `profiles` exists

---

## 📊 OAUTH FLOW DIAGRAM

```
User clicks "Google" or "Facebook" button
         ↓
handleGoogleLogin() / handleFacebookLogin() called
         ↓
signInWithOAuth() called in AuthContext
         ↓
Supabase redirects to Google/Facebook
         ↓
User signs in on Google/Facebook
         ↓
User grants permissions
         ↓
Google/Facebook redirects back to Supabase
         ↓
Supabase callback: /auth/v1/callback
         ↓
Supabase redirects to app: window.location.origin
         ↓
onAuthStateChange fires with SIGNED_IN
         ↓
User session created
         ↓
Profile fetched/created
         ↓
User logged in ✅
```

---

## 🔒 SECURITY BEST PRACTICES

### Google OAuth
- ✅ Use `access_type: 'offline'` for refresh tokens
- ✅ Use `prompt: 'consent'` to always show consent screen
- ✅ Only request necessary scopes (email, profile)
- ✅ Validate redirect URIs strictly

### Facebook OAuth
- ✅ Only request necessary permissions (email, public_profile)
- ✅ Validate redirect URIs strictly
- ✅ Keep App Secret confidential
- ✅ Use HTTPS in production

### General
- ✅ Never expose Client Secrets in frontend code
- ✅ All secrets stored securely in Supabase
- ✅ OAuth happens server-side via Supabase
- ✅ HTTPS required in production

---

## 🎯 PRODUCTION DEPLOYMENT

### Before Going Live

1. **Update Redirect URIs**
   - Add your production domain:
   ```
   https://wasselapp.com
   https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
   ```

2. **Verify App Settings**
   - Google: App is in production mode
   - Facebook: App is "Live" (not Development)

3. **Test End-to-End**
   - Test Google login on production domain
   - Test Facebook login on production domain
   - Verify profile creation
   - Check user experience

4. **Monitor Errors**
   - Watch console for OAuth errors
   - Check Supabase logs
   - Monitor failed login attempts

---

## 📈 EXPECTED RESULTS

After setup, users can:
- ✅ Click "Google" and sign in with Google account
- ✅ Click "Facebook" and sign in with Facebook account
- ✅ Be automatically logged in on return
- ✅ Have profile created automatically
- ✅ See welcome message

**User Experience:**
1. Click OAuth button → 1 second
2. Redirect to Google/Facebook → 2 seconds
3. Sign in (if not already) → 5 seconds
4. Grant permissions → 2 seconds
5. Redirect back → 2 seconds
6. **Total: ~12 seconds for first-time, ~5 seconds for returning users**

---

## 📞 SUPPORT

### Official Documentation
- **Supabase Auth:** https://supabase.com/docs/guides/auth
- **Google OAuth:** https://developers.google.com/identity/protocols/oauth2
- **Facebook Login:** https://developers.facebook.com/docs/facebook-login

### Quick Links
- **Google Cloud Console:** https://console.cloud.google.com/
- **Meta for Developers:** https://developers.facebook.com/
- **Supabase Dashboard:** https://app.supabase.com/

---

## ✅ COMPLETION CHECKLIST

When you can check all these boxes, OAuth is fully set up:

- [ ] Google OAuth credentials created
- [ ] Google provider enabled in Supabase
- [ ] Google login tested and working
- [ ] Facebook App created and live
- [ ] Facebook provider enabled in Supabase
- [ ] Facebook login tested and working
- [ ] Both logins create user profiles
- [ ] Both logins redirect properly
- [ ] Error handling works
- [ ] Production domains configured

---

## 🎉 SUCCESS!

Once complete, your users can sign in with:
- ✅ Email & Password (traditional)
- ✅ Google Account (OAuth)
- ✅ Facebook Account (OAuth)

**All three methods create the same user experience once logged in!**

---

**Last Updated:** February 5, 2026  
**Status:** 📋 Setup Guide Complete  
**Code Status:** ✅ Implementation Ready
