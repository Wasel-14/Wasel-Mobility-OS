# Wassel Brand System - Complete Visual Identity

## 🎨 Three-Tier Logo System

Wassel uses a sophisticated three-tier logo system designed for optimal display across all touchpoints, from 16px favicons to large-scale marketing materials.

---

## 1. 🌍 Detailed Logo (Eco-City Illustration)

**Asset**: `figma:asset/da4c8919d9f7e71040fd3a758750497a3de5b913.png`

### Description
Beautiful circular eco-city illustration featuring:
- 🏙️ Modern city skyline
- 🌳 Green spaces and parks
- 🛣️ Transportation infrastructure
- ✈️ Air travel connectivity
- 🌊 Blue river/waterway
- 🌍 Circular ecosystem design

### Best Used For
✅ Hero sections and splash screens
✅ Marketing materials (posters, billboards, web headers)
✅ Large displays (above 48px)
✅ Auth pages and welcome screens
✅ Dashboard welcome banners
✅ App store screenshots
✅ Social media covers (Facebook, LinkedIn)

### Technical Specs
- **Format**: PNG with transparency
- **Aspect Ratio**: 1:1 (perfect circle)
- **Minimum Size**: 48px × 48px
- **Optimal Size**: 128px+ × 128px+
- **Animation**: 20-second rotation

### Usage Example
```tsx
import { Logo } from './components/Logo';

// Detailed logo (auto-selected for large sizes)
<Logo size="xl" showText={false} variant="detailed" />
<Logo size="lg" showText={true} variant="auto" />
```

---

## 2. 🎯 Simplified Icon

**Component**: `/components/SimplifiedIcon.tsx`

### Description
Minimal geometric icon optimized for small sizes:
- ⭕ Circular boundary (journey completeness)
- 📈 "W" shaped path (Wassel + route)
- 🔵 Three connection nodes (carpooling concept)
- 🎨 Two-color design (primary + secondary)

### Best Used For
✅ App icons (iOS, Android, PWA)
✅ Favicons (16px, 32px, 64px)
✅ Navigation headers (mobile + desktop)
✅ Small UI elements (badges, chips, avatars)
✅ Loading spinners
✅ Social media profile pictures
✅ Browser tabs
✅ Push notifications

### Technical Specs
- **Format**: SVG (scalable vector)
- **Colors**: Uses CSS `currentColor` (theme-aware)
- **Minimum Size**: 16px × 16px
- **Works in**: Monochrome, two-color, full-color
- **Sizes**: xs (16px), sm (24px), md (32px), lg (48px)

### Usage Example
```tsx
import { SimplifiedIcon } from './components/SimplifiedIcon';

// Favicon size
<SimplifiedIcon size="xs" />

// Navigation header
<SimplifiedIcon size="sm" className="text-primary" />

// With animation
<SimplifiedIcon size="md" animate={true} />
```

---

## 3. ✍️ Wordmark / Logotype

**Component**: `/components/Wordmark.tsx`

### Description
Bilingual text-based logo featuring:
- 🇬🇧 "Wassel" (English) - gradient primary to blue
- 🇦🇪 "واصل" (Arabic) - secondary color
- 🎨 Optional simplified icon
- 📐 Horizontal or vertical orientation

### Best Used For
✅ Main navigation bars
✅ Footer branding
✅ Email signatures
✅ Documents and presentations
✅ Partner/sponsor listings
✅ Business cards
✅ Print materials

### Technical Specs
- **Format**: React component with live text
- **Sizes**: sm, md, lg, xl
- **Orientations**: horizontal, vertical
- **Icon**: Optional (showIcon prop)
- **Animation**: Optional fade-in

### Usage Example
```tsx
import { Wordmark } from './components/Wordmark';

// Navigation bar
<Wordmark size="md" showIcon={true} orientation="horizontal" />

// Footer
<Wordmark size="lg" showIcon={true} orientation="vertical" />

// Without icon
<Wordmark size="sm" showIcon={false} />
```

---

## 🎯 Smart Logo Component (Recommended)

The main `<Logo>` component intelligently switches between detailed and simplified versions:

### Auto Mode (Recommended)
```tsx
<Logo size="sm" variant="auto" /> // → Simplified icon (smart choice for nav)
<Logo size="xl" variant="auto" /> // → Detailed illustration (smart choice for hero)
```

### Manual Control
```tsx
<Logo size="md" variant="simplified" /> // → Force simplified
<Logo size="md" variant="detailed" />   // → Force detailed
```

---

## 📐 Size Guidelines

| Size | Pixels | Best Logo Type | Use Case |
|------|--------|----------------|----------|
| **xs** | 16-24px | Simplified Icon | Favicon, small badges |
| **sm** | 24-32px | Simplified Icon | Navigation, mobile header |
| **md** | 32-48px | Auto (Simplified) | Desktop nav, cards |
| **lg** | 48-64px | Auto (Detailed) | Feature sections |
| **xl** | 64px+ | Detailed Illustration | Hero, splash, marketing |

---

## 🎨 Color Usage

### Primary (Brand Blue)
- **Use**: Main logo elements, primary CTA
- **Tokens**: `text-primary`, `bg-primary`
- **Hex**: Defined in `/styles/globals.css`

### Secondary (Action Green)
- **Use**: Accents, secondary elements
- **Tokens**: `text-secondary`, `bg-secondary`
- **Hex**: Defined in `/styles/globals.css`

### Monochrome
All logo variants support monochrome usage:
```tsx
// White on dark background
<SimplifiedIcon className="text-white" />

// Black on light background
<SimplifiedIcon className="text-gray-900" />
```

---

## 📱 Application Map

### Frontend Application

| Location | Component | Size | Variant |
|----------|-----------|------|---------|
| **Navigation Header** | `<Logo>` | sm | auto (simplified) |
| **Landing Hero** | `<Logo>` | xl | detailed |
| **Auth Page** | Detailed image | custom | detailed |
| **Dashboard Welcome** | Detailed image | custom | detailed |
| **Footer** | `<Wordmark>` | md | with icon |
| **Loading Screen** | `<SimplifiedIcon>` | lg | animated |

### External Assets

| Asset | Type | Dimensions | Source |
|-------|------|------------|--------|
| **Favicon** | Simplified Icon | 16×16, 32×32 | Export SVG |
| **App Icon (iOS)** | Simplified Icon | 180×180 | Export PNG |
| **App Icon (Android)** | Simplified Icon | 192×192 | Export PNG |
| **Social Share** | Detailed Logo | 1200×630 | Use detailed |
| **Email Header** | Wordmark | 600×100 | Use wordmark |

---

## 🚀 Implementation Checklist

### ✅ Completed
- [x] Detailed eco-city logo integrated
- [x] Simplified icon component created
- [x] Wordmark component created
- [x] Smart Logo component with auto-switching
- [x] Size optimization system
- [x] Documentation complete

### 📋 Next Steps
1. **Favicon Generation**: Export SimplifiedIcon as 16×16, 32×32 PNG/ICO
2. **App Icons**: Export SimplifiedIcon as 180×180, 192×192, 512×512
3. **Social Assets**: Create 1200×630 detailed logo on gradient background
4. **Email Templates**: Integrate wordmark in email signatures
5. **Print Materials**: Create business card designs with wordmark

---

## 🎭 Usage Principles

### DO ✅
- Use simplified icon for sizes below 48px
- Use detailed logo for hero sections and marketing
- Maintain circular aspect ratio (1:1)
- Use wordmark for text-heavy contexts
- Respect minimum sizes (16px for simplified, 48px for detailed)

### DON'T ❌
- Don't scale detailed logo below 48px (loses clarity)
- Don't add borders, shadows, or rectangular containers
- Don't distort aspect ratio
- Don't change colors arbitrarily
- Don't rotate icons (except detailed logo's intentional animation)
- Don't place on busy backgrounds without proper contrast

---

## 🌍 Bilingual Considerations

### English: "Wassel"
- Primary brand name
- Appears first in wordmark
- Use gradient treatment (primary → blue)

### Arabic: "واصل"
- Equally important brand representation
- Appears second in wordmark
- Use solid secondary color
- Ensure proper RTL text rendering

---

## 📊 Brand System Hierarchy

```
Wassel Brand Identity
│
├── Visual Identity
│   ├── Detailed Logo (eco-city) ⭐ Hero/Marketing
│   ├── Simplified Icon ⭐ Small sizes/Apps
│   └── Wordmark ⭐ Text contexts
│
├── Color System
│   ├── Primary (Blue) - Trust, Technology
│   └── Secondary (Green) - Sustainability, Action
│
└── Typography
    ├── English - Modern sans-serif
    └── Arabic - System UI fonts
```

---

## 💡 Design Philosophy

**The Wassel brand system balances:**
- 🎨 **Beauty** (detailed illustration) with **Functionality** (simplified icon)
- 🌍 **Global appeal** (modern design) with **Local relevance** (bilingual)
- 🚀 **Innovation** (tech-forward) with **Sustainability** (eco-focus)
- 📱 **Digital-first** (scalable SVG) with **Print-ready** (high-res PNG)

---

## 📞 Support

Questions about brand usage? Refer to:
- `/BRAND_GUIDELINES.md` - Overall brand voice and messaging
- `/LOGO_GUIDELINES.md` - Original logo specifications
- `/UI_CIRCLE_FIX_COMPLETE.md` - Circular design principles

---

**Last Updated**: February 5, 2026  
**Version**: 2.0 - Complete Three-Tier System  
**Status**: Production Ready ✅