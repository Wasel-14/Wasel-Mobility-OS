# 🚀 OAUTH QUICK START - 10 MINUTES TO SOCIAL LOGIN

## ⚡ TL;DR

1. **Google**: Get Client ID & Secret from Google Cloud Console
2. **Facebook**: Get App ID & Secret from Meta for Developers
3. **Supabase**: Enable providers and paste credentials
4. **Test**: Click buttons and login with Google/Facebook

**Total Time:** 10-15 minutes

---

## 🔵 GOOGLE (5 minutes)

### Copy This Redirect URL First
```
https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
```
*(Replace YOUR_PROJECT_ID with your Supabase project ID)*

### Steps
1. **Google Cloud Console** → https://console.cloud.google.com/
2. **Create Project** → "Wassel App"
3. **APIs & Services** → **Credentials** → **Create OAuth Client ID**
4. **Web Application** → Name: "Wassel"
5. **Authorized redirect URIs** → Paste the URL above
6. **Create** → Copy **Client ID** and **Client Secret**

### Configure in Supabase
1. **Supabase Dashboard** → **Authentication** → **Providers**
2. **Google** → Toggle ON
3. Paste **Client ID**
4. Paste **Client Secret**
5. **Save**

✅ **Done! Test by clicking "Google" button in your app**

---

## 🔴 FACEBOOK (5 minutes)

### Copy This Redirect URL First
```
https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
```
*(Replace YOUR_PROJECT_ID with your Supabase project ID)*

### Steps
1. **Meta for Developers** → https://developers.facebook.com/
2. **Create App** → "Authenticate users" → "Consumer"
3. **App Name:** "Wassel" → **Create App**
4. **Add Product** → **Facebook Login** → **Set Up**
5. **Settings** (under Facebook Login) → **Valid OAuth Redirect URIs** → Paste URL above
6. **Settings** → **Basic** → Copy **App ID** and **App Secret**
7. Toggle from **Development** to **Live** mode

### Configure in Supabase
1. **Supabase Dashboard** → **Authentication** → **Providers**
2. **Facebook** → Toggle ON
3. Paste **App ID** as Client ID
4. Paste **App Secret** as Client Secret
5. **Save**

✅ **Done! Test by clicking "Facebook" button in your app**

---

## 🧪 TESTING

### Quick Test
```bash
# Open your app
npm run dev

# Click "Sign Up" or "Log In"
# Click "Google" button
Expected: Redirect to Google → Sign in → Redirect back → Logged in ✅

# Click "Facebook" button
Expected: Redirect to Facebook → Sign in → Redirect back → Logged in ✅
```

### Troubleshooting

**"Provider not enabled"**
→ Enable in Supabase Dashboard → Authentication → Providers

**"Redirect URI mismatch"**
→ Make sure redirect URI in Google/Facebook matches Supabase exactly

**"Invalid client"**
→ Re-copy credentials (no extra spaces)

---

## 📋 CHEAT SHEET

### Google Cloud Console
```
Project: Wassel App
OAuth Client Type: Web Application
Redirect URI: https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
Scopes: email, profile (automatic)
```

### Meta for Developers
```
App Name: Wassel
App Type: Consumer
Product: Facebook Login
Redirect URI: https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
Permissions: email, public_profile
App Mode: Live (after testing)
```

### Supabase Settings
```
Google Provider: ON
  Client ID: [from Google]
  Client Secret: [from Google]

Facebook Provider: ON
  Client ID: [App ID from Facebook]
  Client Secret: [App Secret from Facebook]
```

---

## ✅ VERIFICATION

After setup, you should see:

**Console (on button click):**
```
User clicked Google login
Initiating Google OAuth sign-in...
Google OAuth initiated successfully
```

**Browser:**
- Redirects to Google/Facebook
- User signs in
- Redirects back to your app
- User is logged in

**Toast Notifications:**
- "Redirecting to Google..."
- (After redirect) "Welcome to Wassel!"

---

## 🎯 PRODUCTION SETUP

### Add Production Domain

**Google Cloud Console:**
```
Authorized redirect URIs:
  - https://wasselapp.com
  - https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
```

**Facebook App:**
```
Valid OAuth Redirect URIs:
  - https://wasselapp.com
  - https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback
```

**Facebook App Mode:** Live ✅

---

## 🚀 ONE-COMMAND VERIFICATION

```bash
# After setup, run:
npm run dev

# Open browser console
# Click Google button
# Look for: "Google OAuth initiated successfully"

# Click Facebook button  
# Look for: "Facebook OAuth initiated successfully"

# If you see those messages, OAuth is working! 🎉
```

---

## 📞 HELP

**Error?** Check `OAUTH_SETUP_GUIDE.md` for detailed troubleshooting

**Still stuck?** Common issues:
1. Redirect URL typo → Double-check exact match
2. Provider not enabled → Toggle ON in Supabase
3. App in Development mode → Switch to Live (Facebook)
4. Client Secret wrong → Re-copy carefully

---

**Status:** ✅ Ready to Set Up  
**Time:** 10-15 minutes  
**Difficulty:** Easy  
**Result:** Social login enabled! 🎉
