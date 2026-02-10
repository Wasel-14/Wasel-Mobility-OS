import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, CheckCircle, TrendingDown, Users, Clock, 
  MapPin, Calendar, DollarSign, Zap, Star, Route,
  ArrowRightLeft, Navigation, Sparkles, Award, Shield,
  Heart, ThumbsUp, Repeat, TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';

// Animated Counter
function Counter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const current = Math.floor(end * easeOutQuart);
      setCount(current);
      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count}</span>;
}

// Interactive Trip Type Card
interface TripCardProps {
  type: 'wasel' | 'raje3';
  title: string;
  arabicTitle: string;
  description: string;
  icon: string;
  gradient: string;
  accentColor: string;
  features: { icon: any; title: string; description: string }[];
  useCases: string[];
  stats: { label: string; value: string; trend?: string }[];
  routes: { from: string; to: string; price: string; savings?: string }[];
  index: number;
}

function TripCard({ 
  type, title, arabicTitle, description, icon, gradient, 
  accentColor, features, useCases, stats, routes, index 
}: TripCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Glow Effect */}
      <motion.div
        className={`absolute -inset-1 bg-gradient-to-br ${gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
      />

      <div className={`relative bg-gradient-to-br from-white to-${accentColor}/5 rounded-3xl p-1 shadow-2xl border border-${accentColor}/20`}>
        <div className="bg-white/95 backdrop-blur-xl rounded-[1.35rem] overflow-hidden">
          {/* Header Section */}
          <div className={`relative bg-gradient-to-br ${gradient} p-10 overflow-hidden`}>
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle, white 2px, transparent 2px)`,
                backgroundSize: '30px 30px'
              }}
              animate={isHovered ? {
                backgroundPosition: ['0px 0px', '30px 30px'],
                scale: 1.2
              } : {
                backgroundPosition: '0px 0px',
                scale: 1
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />

            {/* Floating Orbs */}
            {isHovered && (
              <>
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-white rounded-full"
                    initial={{
                      x: '50%',
                      y: '100%',
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{
                      x: `${Math.random() * 100}%`,
                      y: `${Math.random() * -100}%`,
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  />
                ))}
              </>
            )}

            <div className="relative z-10 text-center">
              {/* Icon */}
              <motion.div
                animate={isHovered ? {
                  scale: [1, 1.2, 1],
                  rotate: [0, 360]
                } : {
                  scale: 1,
                  rotate: 0
                }}
                transition={{ duration: 0.6 }}
                className="w-24 h-24 mx-auto mb-6 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center relative"
              >
                <span className="text-6xl">{icon}</span>
                
                {/* Pulse Ring */}
                <motion.div
                  className="absolute inset-0 border-4 border-white/40 rounded-3xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
              </motion.div>

              {/* Title */}
              <h2 className="text-5xl font-bold mb-3 text-white">
                {title}
              </h2>
              <p className="text-3xl font-bold text-white/80 mb-4">
                {arabicTitle}
              </p>
              <p className="text-white/90 text-lg max-w-md mx-auto leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="text-center"
              >
                <div className={`text-3xl font-bold ${accentColor} mb-1 flex items-center justify-center gap-2`}>
                  {stat.value.includes('%') || stat.value.includes('+') ? (
                    <Counter end={parseInt(stat.value)} duration={1500} />
                  ) : (
                    stat.value
                  )}
                  {stat.value.includes('%') && '%'}
                  {stat.value.includes('+') && '+'}
                  {stat.trend && (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  )}
                </div>
                <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Sparkles className={`w-5 h-5 ${accentColor}`} />
              Key Features
            </h3>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className={`flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-br from-${accentColor}/5 to-transparent border border-${accentColor}/10 hover:border-${accentColor}/30 transition-all`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Popular Routes */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Route className={`w-5 h-5 ${accentColor}`} />
                Popular Routes
              </h3>
              <div className="space-y-3">
                {routes.map((route, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedRoute(idx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                      selectedRoute === idx
                        ? `border-${accentColor} bg-gradient-to-r ${gradient} bg-opacity-5`
                        : 'border-gray-100 hover:border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${selectedRoute === idx ? 'bg-white/20' : 'bg-gray-100'} flex items-center justify-center`}>
                          <MapPin className={`w-5 h-5 ${selectedRoute === idx ? 'text-white' : accentColor}`} />
                        </div>
                        <div>
                          <div className={`font-bold ${selectedRoute === idx ? 'text-white' : 'text-gray-900'}`}>
                            {route.from} → {route.to}
                          </div>
                          {route.savings && (
                            <div className={`text-xs ${selectedRoute === idx ? 'text-white/80' : 'text-green-600'} font-medium`}>
                              Save {route.savings}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className={`text-2xl font-bold ${selectedRoute === idx ? 'text-white' : accentColor}`}>
                        {route.price}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Use Cases - Expandable */}
            <div>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors mb-4"
              >
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Users className={`w-5 h-5 ${accentColor}`} />
                  Perfect For
                </h3>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight className={`w-5 h-5 ${accentColor} rotate-90`} />
                </motion.div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-3 mb-6">
                      {useCases.map((useCase, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100"
                        >
                          <CheckCircle className={`w-5 h-5 ${accentColor} flex-shrink-0`} />
                          <span className="text-sm text-gray-700">{useCase}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6"
            >
              <Button
                className={`w-full bg-gradient-to-r ${gradient} text-white text-lg h-14 rounded-2xl shadow-lg hover:shadow-xl transition-all`}
              >
                Choose {title}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Comparison Toggle
function ComparisonView() {
  const [distance, setDistance] = useState(100);
  
  const waselPrice = Math.floor(distance * 0.45);
  const raje3Price = Math.floor(distance * 0.75);
  const raje3Discount = Math.floor(raje3Price * 0.15);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-4xl mx-auto mb-16"
    >
      <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
        <h3 className="text-2xl font-bold text-center mb-8">
          See the Difference
        </h3>

        {/* Slider */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600 font-medium">Trip Distance</span>
            <span className="text-2xl font-bold text-primary">{distance} km</span>
          </div>
          <input
            type="range"
            min="50"
            max="200"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="w-full h-3 bg-gradient-to-r from-primary to-secondary rounded-full appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>50 km</span>
            <span>200 km</span>
          </div>
        </div>

        {/* Price Comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Wasel */}
          <motion.div
            whileHover={{ scale: 1.03, y: -5 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-teal-50 border-2 border-primary/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">→</span>
              <div>
                <h4 className="font-bold text-primary text-lg">Wasel (واصل)</h4>
                <p className="text-xs text-gray-600">One-way trip</p>
              </div>
            </div>
            <div className="text-4xl font-bold text-primary mb-2">
              AED <Counter end={waselPrice} duration={800} />
            </div>
            <p className="text-sm text-gray-600">Per person, one way</p>
          </motion.div>

          {/* Raje3 */}
          <motion.div
            whileHover={{ scale: 1.03, y: -5 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-secondary/10 to-green-50 border-2 border-secondary/20 relative overflow-hidden"
          >
            <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              Save {raje3Discount} AED
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">↔</span>
              <div>
                <h4 className="font-bold text-secondary text-lg">Raje3 (راجع)</h4>
                <p className="text-xs text-gray-600">Round trip</p>
              </div>
            </div>
            <div className="text-4xl font-bold text-secondary mb-2">
              AED <Counter end={raje3Price} duration={800} />
            </div>
            <p className="text-sm text-gray-600">Total for round trip</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// Main Component
export function EnhancedTripOptions() {
  const tripTypes = [
    {
      type: 'wasel' as const,
      title: 'Wasel',
      arabicTitle: 'واصل',
      description: 'One-way carpooling trips for single destinations',
      icon: '→',
      gradient: 'from-primary to-teal-600',
      accentColor: 'text-primary',
      stats: [
        { label: 'Users', value: '35000+', trend: 'up' },
        { label: 'Savings', value: '70%' },
        { label: 'Rating', value: '4.9' }
      ],
      features: [
        {
          icon: Clock,
          title: 'Flexible Scheduling',
          description: 'Book trips anytime that suits your schedule'
        },
        {
          icon: Users,
          title: 'Instant Matching',
          description: 'AI finds compatible riders in seconds'
        },
        {
          icon: DollarSign,
          title: 'Lower Commitment',
          description: 'No long-term obligations or contracts'
        },
        {
          icon: Zap,
          title: 'Quick Booking',
          description: 'Reserve your seat in under 30 seconds'
        }
      ],
      useCases: [
        'One-time business meetings',
        'Airport transfers',
        'Shopping trips',
        'Medical appointments',
        'Special events',
        'Weekend getaways',
        'Visiting friends/family',
        'University commutes'
      ],
      routes: [
        { from: 'Dubai', to: 'Abu Dhabi', price: 'AED 45', savings: '70%' },
        { from: 'Sharjah', to: 'Dubai', price: 'AED 25', savings: '65%' },
        { from: 'Ajman', to: 'Sharjah', price: 'AED 15', savings: '60%' }
      ],
      index: 0
    },
    {
      type: 'raje3' as const,
      title: 'Raje3',
      arabicTitle: 'راجع',
      description: 'Smart return trips with discounted round-trip pricing',
      icon: '↔',
      gradient: 'from-secondary to-green-600',
      accentColor: 'text-secondary',
      stats: [
        { label: 'Return Trips', value: '28000+', trend: 'up' },
        { label: 'Extra Savings', value: '15%' },
        { label: 'Rating', value: '4.9' }
      ],
      features: [
        {
          icon: Repeat,
          title: 'Round-Trip Convenience',
          description: 'Book both journeys together seamlessly'
        },
        {
          icon: TrendingDown,
          title: 'Better Value',
          description: 'Save an extra 15% on return journeys'
        },
        {
          icon: Users,
          title: 'Same Driver Comfort',
          description: 'Travel with the same trusted driver'
        },
        {
          icon: Calendar,
          title: 'Scheduled Returns',
          description: 'Plan your return time in advance'
        }
      ],
      useCases: [
        'Daily work commutes',
        'Regular client visits',
        'Recurring appointments',
        'Weekly shopping runs',
        'Gym memberships',
        'School/university daily',
        'Business trips',
        'Family visits'
      ],
      routes: [
        { from: 'Dubai', to: 'Abu Dhabi', price: 'AED 75', savings: '15% off' },
        { from: 'Sharjah', to: 'Dubai', price: 'AED 42', savings: '15% off' },
        { from: 'Ajman', to: 'Sharjah', price: 'AED 25', savings: '15% off' }
      ],
      index: 1
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-gray-50/50 to-white">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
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
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-primary/20 rounded-full text-primary text-sm font-medium shadow-sm mb-6"
          >
            <Award className="w-4 h-4" />
            <span>Choose Your Journey Style</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary"
          >
            Flexible Trip Options
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Choose the journey that fits your needs - whether it's a one-time trip or a regular commute
          </motion.p>
        </div>

        {/* Interactive Comparison */}
        <ComparisonView />

        {/* Trip Cards */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {tripTypes.map((trip) => (
            <TripCard key={trip.type} {...trip} />
          ))}
        </div>

        {/* Bottom Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto"
        >
          {[
            { icon: Shield, label: 'Verified Drivers', color: 'text-blue-600' },
            { icon: Star, label: '4.9/5 Rating', color: 'text-yellow-500' },
            { icon: Heart, label: '99% Satisfaction', color: 'text-red-500' },
            { icon: ThumbsUp, label: '63K+ Trips', color: 'text-green-600' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
            >
              <div className={`w-12 h-12 ${item.color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className="font-bold text-gray-900 text-sm">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
