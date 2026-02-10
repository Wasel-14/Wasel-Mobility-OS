import { motion, AnimatePresence } from 'motion/react';
import { 
  CircleDollarSign, UsersRound, ShieldCheck, Sprout, 
  TrendingUp, Clock, Award, CheckCircle, Zap, Heart, 
  Users, Car, Leaf, Star, ArrowRight, Play, ThumbsUp,
  DollarSign, Shield, Calendar
} from 'lucide-react';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000, suffix = '', prefix = '' }: { end: number; duration?: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startCount = 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const current = Math.floor(startCount + (end - startCount) * easeOutQuart);
      
      setCount(current);

      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

// Feature Card with Detailed Hover State
interface FeatureProps {
  icon: any;
  title: string;
  description: string;
  stats: { label: string; value: string }[];
  benefits: string[];
  color: string;
  bg: string;
  delay: number;
}

function FeatureCard({ icon: Icon, title, description, stats, benefits, color, bg, delay }: FeatureProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-white rounded-3xl overflow-hidden cursor-pointer"
      style={{
        boxShadow: isHovered 
          ? `0 25px 50px -12px ${color.replace('text-', '')}40` 
          : '0 10px 30px rgba(0,0,0,0.1)',
        transition: 'box-shadow 0.3s ease'
      }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Animated Background Gradient */}
      <motion.div 
        className={`absolute inset-0 ${bg.replace('/10', '/5')} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        initial={false}
        animate={isHovered ? { scale: 1.5, rotate: 45 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.6 }}
      />

      {/* Floating Particles on Hover */}
      {isHovered && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${bg} rounded-full`}
              initial={{ 
                x: Math.random() * 100 - 50 + '%',
                y: '100%',
                opacity: 0,
                scale: 0
              }}
              animate={{
                y: ['-20%', '-100%'],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0]
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 p-8">
        {/* Icon with Rotation Animation */}
        <motion.div 
          className={`w-20 h-20 ${bg} rounded-2xl flex items-center justify-center mb-6 relative`}
          animate={isHovered ? { rotate: [0, -10, 10, -10, 0], scale: 1.1 } : { rotate: 3, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Icon className={`w-10 h-10 ${color}`} />
          
          {/* Pulse Ring on Hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className={`absolute inset-0 rounded-2xl ${bg.replace('/10', '/30')}`}
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.5, opacity: 0 }}
                exit={{ scale: 1, opacity: 0 }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Title & Description */}
        <h3 className="text-2xl font-bold mb-3 group-hover:scale-105 transition-transform origin-left">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed mb-6">
          {description}
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              className={`${bg.replace('/10', '/5')} rounded-xl p-3 text-center`}
              whileHover={{ scale: 1.05 }}
            >
              <div className={`text-2xl font-bold ${color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expandable Benefits */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-t border-gray-100 pt-4 space-y-3">
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className={`w-5 h-5 ${color} flex-shrink-0 mt-0.5`} />
                    <span className="text-sm text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expand Indicator */}
        <motion.div 
          className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-gray-400 group-hover:text-gray-600"
          animate={isExpanded ? { rotate: 180 } : { rotate: 0 }}
        >
          <span>{isExpanded ? 'Show Less' : 'Learn More'}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Hover Glow Border */}
      <motion.div
        className={`absolute inset-0 rounded-3xl border-2 ${color.replace('text-', 'border-')} opacity-0 group-hover:opacity-100 pointer-events-none`}
        initial={false}
        animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

// Live Stats Ticker
function LiveStatsTicker() {
  const stats = [
    { label: 'Active Users', value: 50234, icon: Users, suffix: '+', color: 'text-primary' },
    { label: 'Trips Completed', value: 125789, icon: Car, suffix: '', color: 'text-secondary' },
    { label: 'CO₂ Saved (kg)', value: 2847650, icon: Leaf, suffix: '', color: 'text-green-600' },
    { label: 'Average Rating', value: 4.9, icon: Star, suffix: '/5', color: 'text-yellow-500' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-3xl p-8 mb-16"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center"
          >
            <div className="flex justify-center mb-3">
              <div className={`w-12 h-12 ${stat.color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
              <AnimatedCounter 
                end={stat.value} 
                duration={2500}
                suffix={stat.suffix}
              />
            </div>
            <div className="text-sm text-gray-600 font-medium">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Interactive Comparison Slider
function ComparisonSlider() {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 mb-16"
    >
      <h3 className="text-2xl font-bold text-center mb-8">
        See the Savings: Wassel vs Traditional Ride
      </h3>

      <div className="relative mb-8">
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Traditional Ride */}
          <div className="text-center p-6 bg-gray-100 rounded-2xl">
            <div className="text-sm text-gray-600 mb-2">Traditional Ride</div>
            <div className="text-4xl font-bold text-gray-800 mb-1">
              AED <AnimatedCounter end={Math.floor(150 * (sliderValue / 50))} duration={500} />
            </div>
            <div className="text-xs text-gray-500">Dubai → Abu Dhabi</div>
          </div>

          {/* Wassel Ride */}
          <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border-2 border-primary/20">
            <div className="text-sm text-primary mb-2 font-medium">Wassel (Shared)</div>
            <div className="text-4xl font-bold text-primary mb-1">
              AED <AnimatedCounter end={Math.floor(45 * (sliderValue / 50))} duration={500} />
            </div>
            <div className="text-xs text-secondary">Save 70%!</div>
          </div>
        </div>

        {/* Interactive Slider */}
        <div className="space-y-2">
          <label className="text-sm text-gray-600 font-medium">
            Adjust Distance: {Math.floor(sliderValue * 2)} km
          </label>
          <input
            type="range"
            min="20"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>
      </div>

      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
          <TrendingUp className="w-4 h-4" />
          You save AED <AnimatedCounter end={Math.floor(105 * (sliderValue / 50))} duration={500} /> per trip
        </div>
      </div>
    </motion.div>
  );
}

// Main Enhanced Features Section
export function EnhancedFeaturesSection() {
  const features = [
    {
      icon: CircleDollarSign,
      title: "Affordable Travel",
      description: "Share costs and save up to 70% on your journey",
      stats: [
        { label: 'Avg. Savings', value: '70%' },
        { label: 'Monthly Savings', value: 'AED 800' }
      ],
      benefits: [
        'Split fuel and toll costs with fellow passengers',
        'Dynamic pricing based on demand and distance',
        'No surge pricing during peak hours',
        'Loyalty rewards and referral bonuses',
        'Transparent pricing with no hidden fees'
      ],
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      icon: UsersRound,
      title: "Smart Matching",
      description: "AI-powered system finds the perfect ride for you",
      stats: [
        { label: 'Match Rate', value: '98%' },
        { label: 'Avg. Wait', value: '<5min' }
      ],
      benefits: [
        'Advanced algorithm matches compatible travelers',
        'Route optimization for fastest journey',
        'Preference-based matching (smoking, pets, music)',
        'Real-time availability updates',
        'Smart notifications for nearby rides'
      ],
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      icon: ShieldCheck,
      title: "Trust & Safety",
      description: "Verified users and transparent ratings",
      stats: [
        { label: 'Verified Users', value: '100%' },
        { label: 'Safety Score', value: '9.8/10' }
      ],
      benefits: [
        'Government ID verification for all users',
        'Background checks for drivers',
        '24/7 emergency support hotline',
        'Real-time GPS tracking and trip sharing',
        'Insurance coverage for every trip'
      ],
      color: "text-accent",
      bg: "bg-accent/10"
    },
    {
      icon: Sprout,
      title: "Eco-Friendly",
      description: "Reduce emissions and help the environment",
      stats: [
        { label: 'CO₂ Reduced', value: '2.8M kg' },
        { label: 'Trees Saved', value: '47K' }
      ],
      benefits: [
        'Reduce carbon footprint by up to 75%',
        'Earn green credits for eco-friendly trips',
        'Track your environmental impact',
        'Support sustainable urban mobility',
        'Contribute to cleaner air quality'
      ],
      color: "text-green-600",
      bg: "bg-green-100"
    }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50/50 to-white py-24 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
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
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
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
        {/* Header with Animated Badge */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md border border-primary/20 rounded-full text-primary text-sm font-medium shadow-lg mb-6"
          >
            <Zap className="w-4 h-4" />
            <span>Trusted by 50,000+ Travelers</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"
          >
            Why Choose Wassel?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Built on values of convenience, trust, and affordability, redefining how the Middle East moves.
          </motion.p>
        </div>

        {/* Live Stats Ticker */}
        <LiveStatsTicker />

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              {...feature}
              delay={idx * 0.15}
            />
          ))}
        </div>

        {/* Interactive Comparison Slider */}
        <ComparisonSlider />

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Award, label: 'ISO Certified', color: 'text-yellow-500' },
            { icon: Shield, label: '100% Secure', color: 'text-blue-600' },
            { icon: ThumbsUp, label: '98% Satisfaction', color: 'text-green-600' },
            { icon: Clock, label: '24/7 Support', color: 'text-purple-600' }
          ].map((badge, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center"
            >
              <div className={`w-12 h-12 ${badge.color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <badge.icon className={`w-6 h-6 ${badge.color}`} />
              </div>
              <div className="text-sm font-bold text-gray-800">{badge.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
