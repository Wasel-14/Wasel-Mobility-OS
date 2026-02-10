# 🎨 Social Media Banner & Logo Setup Guide

## ✅ Banner Requirements Implemented

### Meta Tags Added to `/index.html`:
- ✅ Open Graph (Facebook, LinkedIn, WhatsApp)
- ✅ Twitter Card
- ✅ Image dimensions: 1200x630px (industry standard)
- ✅ Canonical URL
- ✅ SEO keywords

---

## 📏 Banner Specifications (Best Practices)

### Dimensions
- **Facebook/LinkedIn/WhatsApp**: 1200 x 630px
- **Twitter**: 1200 x 675px (same file works)
- **Format**: PNG or JPG
- **File size**: < 1MB
- **File name**: `wassel-social-banner.png`

### Design Requirements
```
┌────────────────────────────────────┐
│                                    │
│   [Logo]   WASSEL                  │
│                                    │
│   Premium Mobility Platform        │
│   37+ Services | MENA Region       │
│                                    │
│   🚗 Rides  🔑 Rentals  📦 Delivery│
│                                    │
└────────────────────────────────────┘
     1200px × 630px
```

### Content Guidelines
✅ **Include:**
- Wassel logo (180-200px wide)
- Tagline: "Premium Mobility Platform"
- Key stats: "37+ Services"
- Service icons: Rides, Rentals, Delivery
- Brand colors: Teal (#14b8a6), Blue gradients
- Clean, minimal design

❌ **Avoid:**
- Text smaller than 40px
- Complex backgrounds
- Too much text
- Dark colors (ensure contrast)

---

## 📍 Where to Place Banner

1. **Create Banner File:**
   ```
   /public/wassel-social-banner.png (1200x630px)
   ```

2. **Logo File (if separate):**
   ```
   /public/wassel-logo.png (512x512px)
   ```

---

## 🎨 Design Template (Figma/Canva)

### Colors
- Primary: `#14b8a6` (Teal)
- Secondary: `#0891b2` (Cyan)
- Accent: `#f59e0b` (Amber)
- Background: White or light gradient

### Typography
- Heading: Bold, 64-72px
- Subheading: Semibold, 36-42px
- Body: Regular, 28-32px
- Font: Inter, Poppins, or Montserrat

### Layout
```
┌──────────────────────────────────────────┐
│  [Logo 200px]                            │
│                                          │
│  WASSEL                                  │
│  Premium Mobility Super App              │
│  ──────────────────────────────────      │
│                                          │
│  🚗 Rides  •  🔑 Rentals  •  📦 Delivery│
│  🏥 Medical  •  🎓 School  •  🎉 Events │
│                                          │
│  37+ Services Across MENA                │
└──────────────────────────────────────────┘
```

---

## 🔍 Testing Your Banner

### Facebook Debugger
1. Visit: https://developers.facebook.com/tools/debug/
2. Enter: https://wassel.app/
3. Click "Scrape Again"
4. Verify image appears correctly

### Twitter Card Validator
1. Visit: https://cards-dev.twitter.com/validator
2. Enter: https://wassel.app/
3. Preview the card

### LinkedIn Inspector
1. Visit: https://www.linkedin.com/post-inspector/
2. Enter: https://wassel.app/
3. Check the preview

---

## 📱 Mobile Preview Sizes

When shared on different platforms:

**WhatsApp**
- Thumbnail: 400 x 210px
- Full view: 1200 x 630px

**Facebook Feed**
- Desktop: 470 x 246px
- Mobile: 560 x 292px

**Twitter Feed**
- Desktop: 506 x 253px
- Mobile: 100% width, 1.91:1 ratio

**LinkedIn**
- Desktop: 552 x 289px
- Mobile: 100% width

---

## 🎯 Wassel Banner Content Suggestions

### Option 1: Service-Focused
```
🚀 WASSEL
Your Complete Mobility Solution

✓ 37+ Services in One App
✓ Ride-Sharing & Chauffeur
✓ Rentals & Deliveries
✓ Specialized Transport

📍 Serving MENA
```

### Option 2: Feature-Focused
```
🚗 WASSEL
Premium Mobility Platform

🌟 Features:
• On-Demand Chauffeur
• Self-Drive Rentals
• Express Delivery
• School & Medical Transport

Download Now →
```

### Option 3: Stats-Focused
```
⚡ WASSEL
The Super Mobility App

37+ Services | 6 Categories
Ride-Sharing • Rentals • Delivery
Specialized • Chauffeur • Public

🌍 Jordan • UAE • Saudi Arabia
```

---

## 🖼️ Quick Create (Design Tools)

### Using Canva
1. Go to Canva.com
2. Search "Facebook Post" (1200x630)
3. Design using template above
4. Export as PNG
5. Name: `wassel-social-banner.png`
6. Upload to `/public/`

### Using Figma
1. Create frame: 1200 x 630px
2. Add Wassel logo
3. Add text layers (see template)
4. Add service icons
5. Export as PNG
6. Upload to `/public/`

### Using Photoshop
1. New file: 1200 x 630px, 72 DPI
2. Design layout
3. Save for Web (PNG-24)
4. Upload to `/public/`

---

## ✅ Checklist

- [ ] Banner created (1200x630px)
- [ ] File named `wassel-social-banner.png`
- [ ] Uploaded to `/public/`
- [ ] Contains Wassel logo
- [ ] Text is readable at small sizes
- [ ] Colors match brand (#14b8a6)
- [ ] Tested on Facebook Debugger
- [ ] Tested on Twitter Card Validator
- [ ] Tested on LinkedIn Inspector
- [ ] File size < 1MB
- [ ] Looks good on mobile preview

---

## 🎨 Logo Usage

### Main Logo
- Location: `/public/wassel-logo.png`
- Size: 512x512px minimum
- Format: PNG with transparency
- Usage: App icon, social profiles

### Favicon (Already Set Up)
- ✅ `/public/favicon.svg`
- ✅ `/public/favicon.ico`
- ✅ `/public/favicon-16x16.png`
- ✅ `/public/favicon-32x32.png`
- ✅ `/public/apple-touch-icon.png`

---

## 📊 Expected Results

After implementing:

### When shared on WhatsApp
```
┌─────────────────────┐
│  [Banner Image]     │
│                     │
│  Wassel - Premium...│
│  The MENA region's..│
│  wassel.app         │
└─────────────────────┘
```

### When shared on Facebook
```
┌──────────────────────────┐
│  [Banner Image 1200x630] │
│                          │
│  Wassel - Premium Ride...│
│  The MENA region's most..│
│  WASSEL.APP              │
└──────────────────────────┘
```

### When shared on LinkedIn
```
┌────────────────────────────┐
│  [Banner Image]            │
│                            │
│  Wassel - Premium Ride-... │
│  The MENA region's most... │
│  wassel.app                │
└────────────────────────────┘
```

---

## 🚀 Implementation Status

✅ **Complete:**
- Meta tags added to `index.html`
- Open Graph tags configured
- Twitter Card tags configured
- Proper image dimensions specified
- SEO metadata added
- Canonical URL set

⚠️ **Pending:**
- Create actual banner image (1200x630px)
- Upload to `/public/wassel-social-banner.png`
- Test with social media debuggers

---

## 📝 Notes

- Banner image path is currently pointing to `https://wassel.app/wassel-social-banner.png`
- Update to actual domain when deploying
- Consider A/B testing different banner designs
- Update banner seasonally or for campaigns
- Keep backup versions of banners

---

**Created:** February 5, 2026  
**Last Updated:** February 5, 2026  
**Status:** Meta tags complete, awaiting banner creation
