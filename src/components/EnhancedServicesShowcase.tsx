import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, Users, Briefcase, Key, Package, Truck, 
  Bus, Bike, Accessibility, GraduationCap, ShoppingBag,
  ArrowRight, CheckCircle, Clock, DollarSign, Shield,
  Zap, ChevronLeft, ChevronRight, Sparkles
} from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

interface Service {
  id: string;
  category: string;
  title: string;
  arabicTitle: string;
  description: string;
  icon: any;
  color: string;
  gradient: string;
  bgPattern: string;
  features: string[];
  popular?: boolean;
}

const services: Service[] = [
  // Core Ride-Sharing
  {
    id: 'wasel',
    category: 'Ride-Sharing',
    title: 'Wasel',
    arabicTitle: 'واصل',
    description: 'One-way carpooling trips for single destinations',
    icon: Car,
    color: 'text-primary',
    gradient: 'from-primary to-teal-600',
    bgPattern: 'bg-primary/10',
    features: ['Flexible scheduling', 'Instant matching', 'Save up to 70%'],
    popular: true
  },
  {
    id: 'raje3',
    category: 'Ride-Sharing',
    title: 'Raje3',
    arabicTitle: 'راجع',
    description: 'Smart return trips with discounted pricing',
    icon: Users,
    color: 'text-secondary',
    gradient: 'from-secondary to-green-600',
    bgPattern: 'bg-secondary/10',
    features: ['Round-trip discount', 'Same driver', 'Better value'],
    popular: true
  },
  
  // Professional Services
  {
    id: 'chauffeur',
    category: 'Professional',
    title: 'Chauffeur',
    arabicTitle: 'سائق خاص',
    description: 'Premium private chauffeur services',
    icon: Briefcase,
    color: 'text-accent',
    gradient: 'from-accent to-pink-700',
    bgPattern: 'bg-accent/10',
    features: ['Luxury vehicles', 'Professional drivers', 'VIP experience']
  },
  
  // Rentals
  {
    id: 'rental',
    category: 'Rentals',
    title: 'Self-Drive',
    arabicTitle: 'تأجير',
    description: 'Self-drive car and equipment rentals',
    icon: Key,
    color: 'text-blue-600',
    gradient: 'from-blue-600 to-cyan-600',
    bgPattern: 'bg-blue-100',
    features: ['Hourly/Daily rates', 'Wide selection', 'Flexible pickup']
  },
  
  // Delivery & Logistics
  {
    id: 'delivery',
    category: 'Delivery',
    title: 'Package Delivery',
    arabicTitle: 'توصيل',
    description: 'Fast and reliable package delivery',
    icon: Package,
    color: 'text-orange-600',
    gradient: 'from-orange-600 to-red-600',
    bgPattern: 'bg-orange-100',
    features: ['Same-day delivery', 'Real-time tracking', 'Secure handling']
  },
  {
    id: 'logistics',
    category: 'Delivery',
    title: 'Freight & Cargo',
    arabicTitle: 'شحن',
    description: 'Heavy cargo and freight transport',
    icon: Truck,
    color: 'text-gray-700',
    gradient: 'from-gray-700 to-gray-900',
    bgPattern: 'bg-gray-100',
    features: ['Large capacity', 'Interstate shipping', 'Insurance included']
  },
  
  // Specialized Transport
  {
    id: 'wheelchair',
    category: 'Specialized',
    title: 'Accessible',
    arabicTitle: 'مساعدة',
    description: 'Wheelchair-accessible transportation',
    icon: Accessibility,
    color: 'text-purple-600',
    gradient: 'from-purple-600 to-indigo-600',
    bgPattern: 'bg-purple-100',
    features: ['Certified vehicles', 'Trained drivers', 'Easy access']
  },
  {
    id: 'school',
    category: 'Specialized',
    title: 'School Transport',
    arabicTitle: 'نقل مدرسي',
    description: 'Safe school commute for students',
    icon: GraduationCap,
    color: 'text-yellow-600',
    gradient: 'from-yellow-600 to-amber-600',
    bgPattern: 'bg-yellow-100',
    features: ['Safe & monitored', 'Door-to-door', 'Parent tracking']
  },
  
  // Public & Shared
  {
    id: 'shuttle',
    category: 'Public',
    title: 'Shuttle Bus',
    arabicTitle: 'باص مشترك',
    description: 'Scheduled shuttle services',
    icon: Bus,
    color: 'text-green-600',
    gradient: 'from-green-600 to-emerald-600',
    bgPattern: 'bg-green-100',
    features: ['Fixed routes', 'Low cost', 'Eco-friendly']
  },
  {
    id: 'bike',
    category: 'Public',
    title: 'Bike Share',
    arabicTitle: 'دراجة',
    description: 'Electric bike and scooter sharing',
    icon: Bike,
    color: 'text-teal-600',
    gradient: 'from-teal-600 to-cyan-600',
    bgPattern: 'bg-teal-100',
    features: ['Eco-conscious', 'Quick trips', 'City-wide stations']
  },
  {
    id: 'shopping',
    category: 'Delivery',
    title: 'Shopping',
    arabicTitle: 'تسوق',
    description: 'Grocery and shopping delivery',
    icon: ShoppingBag,
    color: 'text-pink-600',
    gradient: 'from-pink-600 to-rose-600',
    bgPattern: 'bg-pink-100',
    features: ['Store-to-door', 'Fresh products', '1-hour delivery']
  }
];

// Service Card Component
function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Popular Badge */}
      {service.popular && (
        <div className="absolute -top-3 -right-3 z-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          POPULAR
        </div>
      )}

      <div 
        className={`relative h-full bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
          isHovered ? `border-${service.color.split('-')[1]}-400` : 'border-gray-100'
        }`}
        style={{
          boxShadow: isHovered ? `0 20px 40px -12px ${service.color.replace('text-', '')}40` : '0 4px 12px rgba(0,0,0,0.05)'
        }}
      >
        {/* Gradient Header */}
        <div className={`relative h-32 bg-gradient-to-br ${service.gradient} overflow-hidden`}>
          {/* Animated Pattern */}
          <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
            animate={isHovered ? { 
              backgroundPosition: ['0px 0px', '20px 20px'],
              scale: 1.1
            } : {
              backgroundPosition: '0px 0px',
              scale: 1
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />

          {/* Icon */}
          <div className="relative h-full flex items-center justify-center">
            <motion.div
              animate={isHovered ? { 
                scale: 1.2, 
                rotate: [0, -10, 10, 0] 
              } : { 
                scale: 1, 
                rotate: 0 
              }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
            >
              <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
            </motion.div>
          </div>

          {/* Floating Particles */}
          {isHovered && (
            <>
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  initial={{ 
                    x: '50%',
                    y: '50%',
                    opacity: 0,
                    scale: 0
                  }}
                  animate={{
                    x: `${50 + (Math.random() - 0.5) * 100}%`,
                    y: `${50 + (Math.random() - 0.5) * 100}%`,
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.1,
                    repeat: Infinity,
                    repeatDelay: 0.5
                  }}
                />
              ))}
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <div className="mb-3">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {service.title}
            </h3>
            <p className={`text-sm font-medium ${service.color}`}>
              {service.arabicTitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            {service.description}
          </p>

          {/* Features */}
          <ul className="space-y-2">
            {service.features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: isHovered ? idx * 0.1 : 0 }}
                className="flex items-start gap-2 text-xs text-gray-700"
              >
                <CheckCircle className={`w-4 h-4 ${service.color} flex-shrink-0 mt-0.5`} />
                <span>{feature}</span>
              </motion.li>
            ))}
          </ul>

          {/* Category Tag */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className={`inline-flex items-center gap-1 px-2 py-1 ${service.bgPattern} ${service.color} rounded-full text-xs font-medium`}>
              {service.category}
            </span>
          </div>
        </div>

        {/* Hover Overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 pointer-events-none`}
          animate={{ opacity: isHovered ? 0.05 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}

// Main Enhanced Services Showcase
export function EnhancedServicesShowcase() {
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All Services' },
    { value: 'Ride-Sharing', label: 'Ride-Sharing' },
    { value: 'Professional', label: 'Professional' },
    { value: 'Rentals', label: 'Rentals' },
    { value: 'Delivery', label: 'Delivery' },
    { value: 'Specialized', label: 'Specialized' },
    { value: 'Public', label: 'Public & Shared' }
  ];

  const filteredServices = filter === 'all' 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-white to-gray-50/50">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-primary/20 rounded-full text-primary text-sm font-medium shadow-sm mb-6"
          >
            <Zap className="w-4 h-4" />
            <span>11 Service Categories</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Complete Mobility Solutions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            From daily commutes to specialized transport, we've got every journey covered
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat.value)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                filter === cat.value
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {cat.label}
              {cat.value === 'all' && (
                <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                  {services.length}
                </span>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Car, label: 'Service Types', value: '11+' },
            { icon: Clock, label: 'Avg. Response', value: '<5min' },
            { icon: DollarSign, label: 'Savings', value: '70%' },
            { icon: Shield, label: 'Safety Rating', value: '9.8/10' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.05 }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}