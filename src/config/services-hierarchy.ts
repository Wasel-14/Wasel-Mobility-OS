/**
 * Wassel Services Hierarchy
 * Complete categorized service structure for the super app
 * 
 * Categories:
 * 1. Ride-Sharing & Carpooling
 * 2. Chauffeur & Professional Services
 * 3. Rentals (Self-Drive & Equipment)
 * 4. Delivery & Logistics
 * 5. Specialized Transport
 * 6. Public & Shared Mobility
 */

import { 
  Car, Users, Crown, Briefcase, Building2, Heart, Sparkles as PartyPopper,
  Key, Bike, Truck as TruckIcon, Ship, Plane, Construction as Tractor,
  Package, Gift, ShoppingBag, Cpu, Box,
  Stethoscope, GraduationCap as School, PawPrint, Baby, Accessibility as Wheelchair,
  Bus, Train, Sparkles, MapPin, Globe, Clock
} from 'lucide-react';

export interface Service {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: any;
  image: string;
  color: string;
  category: string;
  features: string[];
  route: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: any;
  color: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  // ====================================
  // 1. RIDE-SHARING & CARPOOLING
  // ====================================
  {
    id: 'ridesharing',
    name: 'Ride-Sharing & Carpooling',
    nameAr: 'مشاركة الرحلات والتنقل الجماعي',
    description: 'Share rides, save money, reduce carbon footprint',
    descriptionAr: 'شارك الرحلات، وفر المال، قلل البصمة الكربونية',
    icon: Users,
    color: 'from-teal-500 to-teal-700',
    services: [
      {
        id: 'carpool',
        name: 'Carpool',
        nameAr: 'مشاركة السيارة',
        description: 'Share rides with verified travelers',
        descriptionAr: 'شارك الرحلات مع مسافرين موثوقين',
        icon: Users,
        image: 'https://images.unsplash.com/photo-1706054535369-3544ec6d92c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlb3BsZSUyMGNhcnBvb2wlMjBkcml2ZXxlbnwxfHx8fDE3NjczMTkwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-teal-500 to-teal-700',
        category: 'ridesharing',
        features: ['Cost sharing', 'Verified drivers', 'Real-time tracking', 'Flexible schedules'],
        route: '/carpool'
      },
      {
        id: 'intercity',
        name: 'Inter-City Rides',
        nameAr: 'رحلات بين المدن',
        description: 'Long-distance carpooling between cities',
        descriptionAr: 'مشاركة رحلات طويلة بين المدن',
        icon: Globe,
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwdHJpcCUyMGNhciUyMGpvdXJuZXl8ZW58MXx8fHwxNzY5NjQzMDAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-500 to-cyan-600',
        category: 'ridesharing',
        features: ['Affordable travel', 'Pre-booking', 'Route optimization', 'Multiple stops'],
        route: '/intercity'
      }
    ]
  },

  // ====================================
  // 2. SPECIALIZED TRANSPORT [PRIORITY ELEVATED]
  // ====================================
  {
    id: 'specialized',
    name: 'Specialized Transport',
    nameAr: 'النقل المتخصص',
    description: 'Tailored solutions for unique needs',
    descriptionAr: 'حلول مخصصة لاحتياجات فريدة',
    icon: Heart,
    color: 'from-rose-500 to-pink-600',
    services: [
      {
        id: 'school',
        name: 'School Transport',
        nameAr: 'نقل المدارس',
        description: 'Safe student commute services',
        descriptionAr: 'خدمات نقل آمنة للطلاب',
        icon: School,
        image: 'https://images.unsplash.com/photo-1764083029047-6c9b160d3554?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidXMlMjBjaGlsZHJlbiUyMHN0dWRlbnRzfGVufDF8fHx8MTc3MDI1MDMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-yellow-400 to-amber-600',
        category: 'specialized',
        features: ['Door-to-door service', 'GPS tracking', 'Background-checked drivers', 'Parent notifications'],
        route: '/school'
      },
      {
        id: 'medical',
        name: 'Medical Transport',
        nameAr: 'النقل الطبي',
        description: 'Non-emergency medical transport',
        descriptionAr: 'نقل طبي غير طارئ',
        icon: Stethoscope,
        image: 'https://images.unsplash.com/photo-1619618691037-751d1e6c9ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhbnNwb3J0JTIwd2hlZWxjaGFpciUyMGFjY2Vzc2libGV8ZW58MXx8fHwxNzcwMjUwMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-red-500 to-rose-700',
        category: 'specialized',
        features: ['Wheelchair accessible', 'Trained staff', 'Hospital transfers', 'Dialysis transport'],
        route: '/medical'
      },
      {
        id: 'pets',
        name: 'Pet Transport',
        nameAr: 'نقل الحيوانات الأليفة',
        description: 'Pet-friendly transportation',
        descriptionAr: 'نقل مخصص للحيوانات الأليفة',
        icon: PawPrint,
        image: 'https://images.unsplash.com/photo-1759846882524-861b2d666bf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjB0cmFuc3BvcnQlMjBkb2clMjBjYXIlMjB0cmF2ZWx8ZW58MXx8fHwxNzcwMjUwMzA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-orange-400 to-red-500',
        category: 'specialized',
        features: ['Pet carriers', 'Vet visits', 'Airport transport', 'Pet-friendly vehicles'],
        route: '/pets'
      },
      {
        id: 'elderly',
        name: 'Elderly Care Transport',
        nameAr: 'نقل كبار السن',
        description: 'Comfortable rides for seniors',
        descriptionAr: 'رحلات مريحة لكبار السن',
        icon: Heart,
        image: 'https://images.unsplash.com/photo-1768528388214-1c465f4950ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMHNlbmlvciUyMHRyYW5zcG9ydHxlbnwxfHx8fDE3NzAyNTAzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-purple-400 to-pink-500',
        category: 'specialized',
        features: ['Assisted entry/exit', 'Patient drivers', 'Medical appointments', 'Companion service'],
        route: '/elderly'
      },
      {
        id: 'accessibility',
        name: 'Accessibility Services',
        nameAr: 'خدمات ذوي الاحتياجات الخاصة',
        description: 'Wheelchair-accessible vehicles',
        descriptionAr: 'مركبات مجهزة للكراسي المتحركة',
        icon: Wheelchair,
        image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVlbGNoYWlyJTIwYWNjZXNzaWJsZSUyMHZhbnxlbnwxfHx8fDE3Njk2NDMzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-500 to-indigo-600',
        category: 'specialized',
        features: ['Ramp-equipped', 'Trained assistance', 'Comfortable rides', 'Priority booking'],
        route: '/accessibility'
      },
      {
        id: 'events-weddings',
        name: 'Events & Weddings',
        nameAr: 'الفعاليات والأعراس',
        description: 'Luxury transport for special occasions',
        descriptionAr: 'نقل فاخر للمناسبات الخاصة',
        icon: PartyPopper,
        image: 'https://images.unsplash.com/photo-1764269712296-9fddad2455d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwbGltb3VzaW5lJTIwbHV4dXJ5JTIwY2FyfGVufDF8fHx8MTc3MDI1MDMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-fuchsia-500 to-purple-600',
        category: 'specialized',
        features: ['Luxury fleet', 'Red carpet service', 'Decorated vehicles', 'Group transportation'],
        route: '/events-weddings'
      }
    ]
  },

  // ====================================
  // 3. EMPLOYEE TRANSPORT [NEW - CRITICAL]
  // ====================================
  {
    id: 'employee',
    name: 'Employee Transport',
    nameAr: 'نقل الموظفين',
    description: 'Dedicated commute solutions for mall, retail, and showroom staff',
    descriptionAr: 'حلول تنقل مخصصة لموظفي المولات والمحلات والصالات',
    icon: Building2,
    color: 'from-violet-500 to-indigo-600',
    services: [
      {
        id: 'employee-bus',
        name: 'Private Bus',
        nameAr: 'حافلة خاصة',
        description: 'Company-dedicated employee transport buses (2-50 seats)',
        descriptionAr: 'حافلات نقل موظفين مخصصة للشركة (٢-٥٠ مقعد)',
        icon: Bus,
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXBsb3llZSUyMGJ1cyUyMGNvbW11dGV8ZW58MXx8fHwxNzY3MzE5MDMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-600 to-indigo-700',
        category: 'employee',
        features: ['Variable capacity (2-50 seats)', 'Small/Medium/Large bus types', 'Fixed routes', 'Corporate contracts', 'Most economical per employee'],
        route: '/employee-bus'
      },
      {
        id: 'employee-car-shared',
        name: 'Private Car - Shared',
        nameAr: 'سيارة خاصة - مشتركة',
        description: 'Cost-optimized ride sharing with other employees',
        descriptionAr: 'مشاركة رحلة موفرة للتكلفة مع موظفين آخرين',
        icon: Users,
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJwb29sJTIwY29tbXV0ZSUyMHdvcmtlcnN8ZW58MXx8fHwxNzY3MzE5MDMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-teal-500 to-cyan-600',
        category: 'employee',
        features: ['Medium capacity (4-6 seats)', 'Shared costs', 'Flexible pickup points', 'Mid-range pricing'],
        route: '/employee-car-shared'
      },
      {
        id: 'employee-car-personal',
        name: 'Private Car - Personal',
        nameAr: 'سيارة خاصة - شخصية',
        description: 'Fully private, premium transport for employees',
        descriptionAr: 'نقل خاص وفاخر بالكامل للموظفين',
        icon: Car,
        image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YXRlJTIwY2FyJTIwZHJpdmVyJTIwbHV4dXJ5fGVufDF8fHx8MTc2NzMxOTAzMnww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-amber-500 to-yellow-600',
        category: 'employee',
        features: ['Private vehicle (1-3 seats)', 'Executive comfort', 'Premium service', 'Highest privacy'],
        route: '/employee-car-personal'
      },
      {
        id: 'daily-commute',
        name: 'Daily Go & Return Work Commute',
        nameAr: 'تنقل يومي ذهاب وعودة للعمل',
        description: 'Scheduled, reliable pickup and drop-off for employees',
        descriptionAr: 'استقبال وتوصيل يومي مجدول وموثوق للموظفين',
        icon: Clock,
        image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlseSUyMGNvbW11dGUlMjB3b3JrJTIwdHJhbnNwb3J0fGVufDF8fHx8MTc2NzMxOTAzMnww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-green-500 to-emerald-600',
        category: 'employee',
        features: ['Fixed schedules', 'Morning pickup & evening return', 'Monthly subscriptions', 'Guaranteed service'],
        route: '/daily-commute'
      }
    ]
  },

  // ====================================
  // 4. CHAUFFEUR & PROFESSIONAL SERVICES
  // ====================================
  {
    id: 'chauffeur',
    name: 'Chauffeur & Professional Services',
    nameAr: 'خدمات السائقين المحترفين',
    description: 'Professional drivers for all your needs',
    descriptionAr: 'سائقون محترفون لجميع احتياجاتك',
    icon: Crown,
    color: 'from-amber-500 to-yellow-600',
    services: [
      {
        id: 'luxury',
        name: 'Luxury Chauffeur',
        nameAr: 'سائق فاخر',
        description: 'Premium vehicles with professional chauffeurs',
        descriptionAr: 'سيارات فاخرة مع سائقين محترفين',
        icon: Crown,
        image: 'https://images.unsplash.com/photo-1764090317825-9b76e437c8d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMGNhciUyMGNoYXVmZmV1cnxlbnwxfHx8fDE3NjczMTkwMzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-amber-500 to-yellow-600',
        category: 'chauffeur',
        features: ['Premium vehicles', 'Professional drivers', 'VIP service', 'Airport meet & greet'],
        route: '/luxury'
      },
      {
        id: 'corporate',
        name: 'Corporate Transport',
        nameAr: 'نقل الشركات',
        description: 'Business transportation solutions',
        descriptionAr: 'حلول نقل الأعمال',
        icon: Briefcase,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMGNhciUyMG1lZXRpbmd8ZW58MXx8fHwxNzY5NjQzMDMwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-slate-700 to-slate-900',
        category: 'chauffeur',
        features: ['Corporate accounts', 'Monthly packages', 'Invoice billing', 'Multiple users'],
        route: '/corporate'
      },
      {
        id: 'airport',
        name: 'Airport Transfer',
        nameAr: 'نقل المطار',
        description: 'Reliable airport pickup & drop-off',
        descriptionAr: 'استقبال وتوصيل موثوق للمطار',
        icon: Plane,
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb3J0JTIwdHJhbnNmZXIlMjBjYXJ8ZW58MXx8fHwxNzY5NjQzMDYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-sky-500 to-blue-600',
        category: 'chauffeur',
        features: ['Flight tracking', 'Meet & greet', 'Fixed rates', '24/7 available'],
        route: '/airport'
      },
      {
        id: 'hourly-chauffeur',
        name: 'Hourly Chauffeur',
        nameAr: 'سائق بالساعة',
        description: 'Hire a driver by the hour',
        descriptionAr: 'استأجر سائق بالساعة',
        icon: Clock,
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkcml2ZXIlMjB1bmlmb3JtfGVufDF8fHx8MTc2OTY0MzEyMHww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-indigo-500 to-purple-600',
        category: 'chauffeur',
        features: ['Flexible hours', 'Professional drivers', 'Multiple stops', 'No surge pricing'],
        route: '/hourly-chauffeur'
      }
    ]
  },

  // ====================================
  // 5. RENTALS (Self-Drive & Equipment)
  // ====================================
  {
    id: 'rentals',
    name: 'Rentals',
    nameAr: 'الإيجارات',
    description: 'Self-drive vehicles and equipment rentals',
    descriptionAr: 'تأجير المركبات والمعدات للقيادة الذاتية',
    icon: Key,
    color: 'from-indigo-500 to-purple-600',
    services: [
      {
        id: 'car-rental',
        name: 'Car Rental',
        nameAr: 'تأجير السيارات',
        description: 'Self-drive cars for any duration',
        descriptionAr: 'سيارات للقيادة الذاتية لأي مدة',
        icon: Car,
        image: 'https://images.unsplash.com/photo-1604445415362-2a9840bd5ff6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xkaW5nJTIwY2FyJTIwa2V5cyUyMHJlbnRhbHxlbnwxfHx8fDE3NjczMTkwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-600 to-indigo-700',
        category: 'rentals',
        features: ['Hourly/daily/weekly', 'Economy to luxury', 'Unlimited mileage', 'Insurance included'],
        route: '/car-rental'
      },
      {
        id: 'motorcycle-rental',
        name: 'Motorcycle Rental',
        nameAr: 'تأجير الدراجات النارية',
        description: 'Sport & cruiser bikes for rent',
        descriptionAr: 'دراجات رياضية وسياحية للإيجار',
        icon: Bike,
        image: 'https://images.unsplash.com/photo-1704613268754-2f25a521930b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmVudGFsJTIwc3BvcnQlMjBiaWtlfGVufDF8fHx8MTc2OTY0MDMzMnww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-orange-500 to-red-600',
        category: 'rentals',
        features: ['Sport bikes', 'Cruisers', 'Scooters', 'Helmets included'],
        route: '/motorcycle-rental'
      },
      {
        id: 'van-rental',
        name: 'Van & Minibus Rental',
        nameAr: 'تأجير الفانات والحافلات الصغيرة',
        description: 'Large vehicles for groups',
        descriptionAr: 'مركبات كبيرة للمجموعات',
        icon: Bus,
        image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjZWRlcyUyMHNwcmludGVyJTIwdmFuJTIwd2hpdGV8ZW58MXx8fHwxNzY5NjQzMTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-cyan-600 to-blue-700',
        category: 'rentals',
        features: ['7-15 seaters', 'Extra luggage space', 'GPS included', 'Group travel'],
        route: '/van-rental'
      },
      {
        id: 'truck-rental',
        name: 'Truck Rental',
        nameAr: 'تأجير الشاحنات',
        description: 'Self-drive trucks for moving & cargo',
        descriptionAr: 'شاحنات للنقل والبضائع',
        icon: TruckIcon,
        image: 'https://images.unsplash.com/photo-1597266833335-ccd08f703654?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVpZ2h0JTIwdHJ1Y2slMjBjYXJnbyUyMGxvZ2lzdGljc3xlbnwxfHx8fDE3NjczMTkwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-slate-600 to-slate-800',
        category: 'rentals',
        features: ['Various sizes', 'Moving equipment', 'Loading assistance', 'Flexible rental'],
        route: '/truck-rental'
      },
      {
        id: 'luxury-car-rental',
        name: 'Luxury Car Rental',
        nameAr: 'تأجير السيارات الفاخرة',
        description: 'Premium self-drive vehicles',
        descriptionAr: 'سيارات فاخرة للقيادة الذاتية',
        icon: Crown,
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXIlMjByZWR8ZW58MXx8fHwxNzY5NjQzMTgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-yellow-500 to-amber-600',
        category: 'rentals',
        features: ['Sports cars', 'Luxury SUVs', 'Exotic vehicles', 'VIP service'],
        route: '/luxury-rental'
      },
      {
        id: 'boat-rental',
        name: 'Boat & Yacht Rental',
        nameAr: 'تأجير القوارب واليخوت',
        description: 'Watercraft rentals for leisure',
        descriptionAr: 'تأجير القوارب للترفيه',
        icon: Ship,
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMHNlYXxlbnwxfHx8fDE3Njk2NDMyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-400 to-cyan-500',
        category: 'rentals',
        features: ['Speedboats', 'Yachts', 'Captain available', 'Coastal trips'],
        route: '/boat-rental'
      },
      {
        id: 'equipment-rental',
        name: 'Equipment Rental',
        nameAr: 'تأجير المعدات',
        description: 'Construction & heavy equipment',
        descriptionAr: 'معدات البناء والمعدات الثقيلة',
        icon: Tractor,
        image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBlcXVpcG1lbnQlMjBtYWNoaW5lcnl8ZW58MXx8fHwxNzY5NjQzMjQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-orange-600 to-red-700',
        category: 'rentals',
        features: ['Excavators', 'Forklifts', 'Generators', 'Operator available'],
        route: '/equipment-rental'
      }
    ]
  },

  // ====================================
  // 6. DELIVERY & LOGISTICS
  // ====================================
  {
    id: 'delivery',
    name: 'Delivery & Logistics',
    nameAr: 'التوصيل والخدمات اللوجستية',
    description: 'Fast and reliable delivery services',
    descriptionAr: 'خدمات توصيل سريعة وموثوقة',
    icon: Package,
    color: 'from-blue-500 to-cyan-500',
    services: [
      {
        id: 'package-delivery',
        name: 'Package Delivery',
        nameAr: 'توصيل الطرود',
        description: 'Same-day & next-day delivery',
        descriptionAr: 'توصيل في نفس اليوم أو اليوم التالي',
        icon: Package,
        image: 'https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VyaWVyJTIwZGVsaXZlcnklMjBwYWNrYWdlJTIwc2VydmljZXxlbnwxfHx8fDE3NjczMTkwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-500 to-cyan-500',
        category: 'delivery',
        features: ['Real-time tracking', 'Proof of delivery', 'Insurance available', 'Scheduled delivery'],
        route: '/delivery'
      },
      {
        id: 'gift-delivery',
        name: 'Gift Delivery',
        nameAr: 'توصيل الهدايا',
        description: 'Send gifts door-to-door',
        descriptionAr: 'أرسل الهدايا من باب لباب',
        icon: Gift,
        image: 'https://images.unsplash.com/photo-1480632563560-30f503c09195?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwYm94JTIwd3JhcHBlZCUyMHByZXNlbnQlMjBkZWxpdmVyeXxlbnwxfHx8fDE3Njk2NDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-pink-500 to-purple-600',
        category: 'delivery',
        features: ['Gift wrapping', 'Personalized cards', 'Same-day delivery', 'Photo confirmation'],
        route: '/gift-delivery'
      },
      {
        id: 'food-delivery',
        name: 'Food & Grocery',
        nameAr: 'توصيل الطعام والبقالة',
        description: 'Hot food & fresh groceries',
        descriptionAr: 'طعام ساخن وبقالة طازجة',
        icon: ShoppingBag,
        image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBiYWclMjBncm9jZXJ5fGVufDF8fHx8MTc2OTY0MzI3MHww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-green-500 to-emerald-600',
        category: 'delivery',
        features: ['Temperature controlled', 'Fast delivery', 'Restaurant partnerships', 'Fresh guarantee'],
        route: '/food-delivery'
      },
      {
        id: 'freight',
        name: 'Freight & Cargo',
        nameAr: 'الشحن والبضائع',
        description: 'Heavy cargo logistics',
        descriptionAr: 'خدمات لوجستية للبضائع الثقيلة',
        icon: TruckIcon,
        image: 'https://images.unsplash.com/photo-1597266833335-ccd08f703654?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVpZ2h0JTIwdHJ1Y2slMjBjYXJnbyUyMGxvZ2lzdGljc3xlbnwxfHx8fDE3NjczMTkwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-slate-600 to-slate-800',
        category: 'delivery',
        features: ['Large shipments', 'B2B logistics', 'Customs clearance', 'Loading service'],
        route: '/freight'
      },
      {
        id: 'express-delivery',
        name: 'Express Delivery',
        nameAr: 'التوصيل السريع',
        description: 'Urgent deliveries within hours',
        descriptionAr: 'توصيل عاجل خلال ساعات',
        icon: Cpu,
        image: 'https://images.unsplash.com/photo-1766421687400-e7e742d6f39d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHByZXNzJTIwZGVsaXZlcnklMjBmYXN0JTIwY291cmllciUyMG1vdG9yY3ljbGV8ZW58MXx8fHwxNzcwMjUwMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-red-500 to-orange-600',
        category: 'delivery',
        features: ['1-3 hour delivery', 'Priority handling', 'Direct routes', 'Premium service'],
        route: '/express-delivery'
      }
    ]
  },

  // ====================================
  // 7. PUBLIC & SHARED MOBILITY
  // ====================================
  {
    id: 'public',
    name: 'Public & Shared Mobility',
    nameAr: 'التنقل العام والمشترك',
    description: 'Sustainable city transportation',
    descriptionAr: 'نقل مدني مستدام',
    icon: Bus,
    color: 'from-cyan-500 to-blue-600',
    services: [
      {
        id: 'shuttle',
        name: 'Shuttle Service',
        nameAr: 'خدمة الحافلات',
        description: 'Scheduled group transport',
        descriptionAr: 'نقل جماعي مجدول',
        icon: Bus,
        image: 'https://images.unsplash.com/photo-1764776401208-18c289c9c80c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzaHV0dGxlJTIwYnVzJTIwdHJhdmVsfGVufDF8fHx8MTc2NzMxOTAzMnww&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-blue-600 to-indigo-700',
        category: 'public',
        features: ['Fixed routes', 'Airport shuttles', 'Hotel transfers', 'Event transport'],
        route: '/shuttle'
      },
      {
        id: 'public-bus',
        name: 'Smart Bus',
        nameAr: 'الحافلة الذكية',
        description: 'Modern city bus network',
        descriptionAr: 'شبكة حافلات مدينة حديثة',
        icon: Sparkles,
        image: 'https://images.unsplash.com/photo-1768195319572-9aeca73da566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwdWJsaWMlMjBidXMlMjBzdGF0aW9uJTIwY2l0eXxlbnwxfHx8fDE3Njk2NDAyNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-cyan-500 to-blue-600',
        category: 'public',
        features: ['Real-time arrivals', 'Eco-friendly', 'Affordable', 'City coverage'],
        route: '/public-bus'
      },
      {
        id: 'commuter',
        name: 'Commuter Pass',
        nameAr: 'بطاقة التنقل',
        description: 'Monthly subscriptions for daily commutes',
        descriptionAr: 'اشتراكات شهرية للتنقل اليومي',
        icon: MapPin,
        image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdXRlciUyMHRyYWluJTIwc3Vid2F5JTIwcGFzc2VuZ2Vyc3xlbnwxfHx8fDE3Njk2NDMzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        color: 'from-teal-500 to-cyan-600',
        category: 'public',
        features: ['Fixed routes', 'Guaranteed seats', 'Cost effective', 'Monthly billing'],
        route: '/commuter'
      }
    ]
  }
];

// Flat list of all services for easy lookup
export const allServices: Service[] = serviceCategories.flatMap(cat => cat.services);

// Get services by category
export function getServicesByCategory(categoryId: string): Service[] {
  const category = serviceCategories.find(cat => cat.id === categoryId);
  return category?.services || [];
}

// Get service by ID
export function getServiceById(serviceId: string): Service | undefined {
  return allServices.find(service => service.id === serviceId);
}

// Get category for a service
export function getCategoryForService(serviceId: string): ServiceCategory | undefined {
  return serviceCategories.find(cat => 
    cat.services.some(service => service.id === serviceId)
  );
}

// Export summary for quick reference
export const serviceSummary = {
  totalCategories: serviceCategories.length,
  totalServices: allServices.length,
  categories: serviceCategories.map(cat => ({
    id: cat.id,
    name: cat.name,
    serviceCount: cat.services.length
  }))
};