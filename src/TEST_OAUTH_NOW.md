# 🧪 TEST OAUTH NOW - 3 MINUTE TEST

## Quick Test (Before OAuth Setup)

### 1. Run Your App
```bash
npm run dev
```

### 2. Open Browser Console
Press `F12` or `Cmd+Option+I`

### 3. Click Google Button

**Expected Console Output:**
```
User clicked Google login
Initiating Google OAuth sign-in...
Google OAuth error: [Error object]
Google login error: Error: Google login is not enabled. Please configure it in your Supabase dashboard.
```

**Expected UI:**
- Toast notification (red): "Google Login Failed"
- Description: "Google login is not enabled. Please configure it in your Supabase dashboard."

✅ **This error is CORRECT!** It means the code works, it just needs configuration.

---

### 4. Click Facebook Button

**Expected Console Output:**
```
User clicked Facebook login
Initiating Facebook OAuth sign-in...
Facebook OAuth error: [Error object]
Facebook login error: Error: Facebook login is not enabled. Please configure it in your Supabase dashboard.
```

**Expected UI:**
- Toast notification (red): "Facebook Login Failed"
- Description: "Facebook login is not enabled. Please configure it in your Supabase dashboard."

✅ **This error is CORRECT!** It means the code works, it just needs configuration.

---

## ✅ Success Indicators

If you see the errors above, **the OAuth code is working correctly!**

The errors mean:
- ✅ OAuth buttons work
- ✅ Error detection works
- ✅ User feedback works
- ✅ Code is ready for OAuth configuration

---

## 🚀 Next Step: Configure OAuth

### Option 1: Quick Setup (10 minutes)
Follow: `/OAUTH_SETUP_QUICKSTART.md`

### Option 2: Detailed Setup (15 minutes)
Follow: `/OAUTH_SETUP_GUIDE.md`

---

## After OAuth Configuration

### Test Again - Expected Results:

**Click Google Button:**
```
Console:
✅ User clicked Google login
✅ Initiating Google OAuth sign-in...
✅ Google OAuth initiated successfully

Browser:
✅ Redirects to Google login page
✅ Sign in with Google account
✅ Redirects back to your app
✅ User is logged in!
```

**Click Facebook Button:**
```
Console:
✅ User clicked Facebook login
✅ Initiating Facebook OAuth sign-in...
✅ Facebook OAuth initiated successfully

Browser:
✅ Redirects to Facebook login page
✅ Sign in with Facebook account
✅ Redirects back to your app
✅ User is logged in!
```

---

## 🔍 Debugging Tips

### If Button Does Nothing
**Check:**
1. Is loading state stuck? → Refresh page
2. Any console errors? → Check network tab
3. Supabase configured? → Check `/utils/supabase/info.tsx`

### If Redirect Fails
**Check:**
1. Redirect URL in Google/Facebook matches Supabase
2. OAuth provider is enabled in Supabase
3. Credentials are correct (no extra spaces)

### If Profile Not Created
**Check Console:**
```
Expected after OAuth redirect:
- "Auth state changed: SIGNED_IN"
- "User signed in, checking/creating profile..."
- "No profile found for OAuth user, creating one..."
- "authAPI.createProfile: Creating profile for OAuth user"
- "authAPI.createProfile: Profile created successfully"
```

If you see these logs, profile creation is working!

---

## 📊 Test Checklist

### Before OAuth Setup ✓
- [ ] App runs without errors
- [ ] Google button shows error message
- [ ] Facebook button shows error message
- [ ] Error messages are clear
- [ ] Console logs detailed errors

### After OAuth Setup ✓
- [ ] Google button redirects to Google
- [ ] Can sign in with Google account
- [ ] Redirects back to app
- [ ] User is logged in with profile
- [ ] Facebook button redirects to Facebook
- [ ] Can sign in with Facebook account
- [ ] Redirects back to app
- [ ] User is logged in with profile
- [ ] Returning users login instantly
- [ ] Profile data loads correctly

---

## 🎯 Quick Commands

### Check Supabase Connection
```javascript
// In browser console after app loads
console.log('Supabase configured:', window._supabaseClient ? 'Yes' : 'No');
```

### Check Auth State
```javascript
// In browser console
window._supabaseClient.auth.getSession().then(({data}) => {
  console.log('Current session:', data.session ? 'Active' : 'None');
  console.log('User:', data.session?.user);
});
```

### Trigger OAuth Manually
```javascript
// In browser console (after setup)
window._supabaseClient.auth.signInWithOAuth({
  provider: 'google'
});
```

---

## 🎉 Success Criteria

**OAuth is working when:**
1. ✅ Click Google → Redirect to Google
2. ✅ Sign in → Redirect back
3. ✅ User logged in automatically
4. ✅ Profile exists in database
5. ✅ Dashboard loads with user data
6. ✅ Same for Facebook

**Total test time: 2 minutes per provider**

---

**Ready to configure OAuth?**  
→ Start with `/OAUTH_SETUP_QUICKSTART.md`

**Need help?**  
→ Check `/OAUTH_SETUP_GUIDE.md` for detailed troubleshooting
