import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, Play, ThumbsUp, MessageSquare, CheckCircle, 
  MapPin, Calendar, Users, Award, Quote, ChevronLeft, 
  ChevronRight, Filter, TrendingUp, Heart, Shield,
  Video, Image as ImageIcon, ArrowRight, Clock
} from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  quote: string;
  fullReview: string;
  author: string;
  role: string;
  route: string;
  rating: number;
  image: string;
  verified: boolean;
  tripCount: number;
  memberSince: string;
  hasVideo: boolean;
  videoThumbnail?: string;
  highlights: string[];
  savings: string;
  category: 'daily-commute' | 'long-distance' | 'airport' | 'recurring';
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Wassel saved me over 60% on my weekly commute from Dubai to Abu Dhabi. The drivers are professional and friendly!",
    fullReview: "I've been using Wassel for 6 months now for my daily commute from Dubai to Abu Dhabi. The experience has been nothing short of amazing. Not only do I save around AED 800 per month, but I've also met wonderful people along the way. The app's smart matching system pairs me with like-minded professionals, and the rides have become a networking opportunity. The safety features like real-time tracking and verified drivers give me complete peace of mind.",
    author: "Ahmed K.",
    role: "Business Consultant",
    route: "Dubai → Abu Dhabi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400",
    verified: true,
    tripCount: 142,
    memberSince: "March 2024",
    hasVideo: true,
    videoThumbnail: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?fit=crop&w=800&h=450",
    highlights: ["Professional drivers", "60% cost savings", "Networking opportunity"],
    savings: "AED 800/month",
    category: 'daily-commute'
  },
  {
    id: 2,
    quote: "I love the Raje3 feature! It makes planning return trips so much easier and more affordable.",
    fullReview: "As someone who frequently travels between Riyadh and Jeddah for work, the Raje3 (return trip) feature has been a game-changer. I can book both legs of my journey at once and get a discount. The drivers remember my preferences, and I feel like I'm traveling with a friend. The customer support is exceptional - they helped me reschedule a trip last minute without any hassle.",
    author: "Sarah M.",
    role: "Marketing Director",
    route: "Riyadh → Jeddah",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=400&h=400",
    verified: true,
    tripCount: 87,
    memberSince: "January 2024",
    hasVideo: false,
    highlights: ["Easy return trips", "Excellent support", "Consistent quality"],
    savings: "AED 1,200/month",
    category: 'long-distance'
  },
  {
    id: 3,
    quote: "Safe, reliable, and eco-friendly. Wassel is exactly what the Middle East needed for modern travel.",
    fullReview: "I'm passionate about sustainability, and Wassel helps me reduce my carbon footprint while saving money. The app shows me how much CO₂ I've saved, which is incredibly motivating. Every driver I've met has been courteous and professional. The verification process gives me confidence, and I love that I can see driver ratings before accepting a ride.",
    author: "Omar A.",
    role: "Environmental Engineer",
    route: "Cairo → Alexandria",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400",
    verified: true,
    tripCount: 64,
    memberSince: "February 2024",
    hasVideo: true,
    videoThumbnail: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?fit=crop&w=800&h=450",
    highlights: ["Eco-friendly option", "Professional drivers", "Transparent ratings"],
    savings: "520 kg CO₂ saved",
    category: 'recurring'
  },
  {
    id: 4,
    quote: "Airport transfers have never been this affordable. I recommend Wassel to all my colleagues!",
    fullReview: "I travel frequently for work, and airport transfers used to eat up my travel budget. With Wassel, I share rides with other professionals heading to the airport, and I pay a fraction of what I used to. The drivers are always punctual, help with luggage, and know the best routes to avoid traffic.",
    author: "Fatima H.",
    role: "Sales Executive",
    route: "Sharjah → DXB Airport",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?fit=crop&w=400&h=400",
    verified: true,
    tripCount: 156,
    memberSince: "December 2023",
    hasVideo: false,
    highlights: ["Affordable airport rides", "Always punctual", "Professional service"],
    savings: "AED 600/month",
    category: 'airport'
  },
  {
    id: 5,
    quote: "The smart matching feature is incredible! I've made friends and business connections through Wassel.",
    fullReview: "What started as a cost-saving solution has turned into something much more valuable. The AI matches me with people who work in similar industries, and I've had incredible conversations during my commutes. I've even landed a client through a connection I made on Wassel!",
    author: "Khalid R.",
    role: "Tech Entrepreneur",
    route: "Dubai Marina → Business Bay",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?fit=crop&w=400&h=400",
    verified: true,
    tripCount: 203,
    memberSince: "October 2023",
    hasVideo: true,
    videoThumbnail: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?fit=crop&w=800&h=450",
    highlights: ["Smart matching", "Business networking", "Consistent quality"],
    savings: "AED 450/month",
    category: 'daily-commute'
  },
  {
    id: 6,
    quote: "As a solo female traveler, the safety features give me complete peace of mind. Highly recommended!",
    fullReview: "Safety is my top priority, and Wassel exceeds all expectations. The real-time tracking, emergency button, and verified driver profiles make me feel secure. I can share my trip details with family instantly. The community is respectful and professional.",
    author: "Layla S.",
    role: "University Professor",
    route: "Amman → Dead Sea",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=400&h=400",
    verified: true,
    tripCount: 45,
    memberSince: "April 2024",
    hasVideo: false,
    highlights: ["Excellent safety features", "Respectful community", "Peace of mind"],
    savings: "AED 350/month",
    category: 'recurring'
  }
];

// Animated Rating Stars
function AnimatedStars({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 0.3 }}
        >
          <Star 
            className={`${sizeClasses[size]} ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        </motion.div>
      ))}
    </div>
  );
}

// Enhanced Testimonial Card
function TestimonialCard({ testimonial, onExpand }: { testimonial: Testimonial; onExpand: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden h-full flex flex-col cursor-pointer group"
      onClick={onExpand}
    >
      {/* Video Badge */}
      {testimonial.hasVideo && (
        <motion.div
          className="absolute top-4 right-4 z-10 bg-accent text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg"
          whileHover={{ scale: 1.1 }}
        >
          <Video className="w-3 h-3" />
          <span>VIDEO</span>
        </motion.div>
      )}

      {/* Verified Badge */}
      {testimonial.verified && (
        <div className="absolute top-4 left-4 z-10 bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
          <CheckCircle className="w-3 h-3" />
          <span>VERIFIED</span>
        </div>
      )}

      <div className="p-8 flex-1 flex flex-col">
        {/* Quote Icon */}
        <motion.div
          animate={isHovered ? { scale: 1.2, rotate: 180 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-4"
        >
          <Quote className="w-8 h-8 text-white/30" />
        </motion.div>

        {/* Rating */}
        <div className="mb-6">
          <AnimatedStars rating={testimonial.rating} size="md" />
        </div>

        {/* Quote */}
        <p className="text-white text-lg italic mb-6 leading-relaxed flex-1">
          "{testimonial.quote}"
        </p>

        {/* Highlights */}
        <div className="mb-6 space-y-2">
          {testimonial.highlights.slice(0, 2).map((highlight, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-2 text-white/70 text-sm"
            >
              <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
              <span>{highlight}</span>
            </motion.div>
          ))}
        </div>

        {/* User Info */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/10">
          <div className="relative">
            <div className="w-14 h-14 aspect-square rounded-full overflow-hidden border-2 border-white/30 flex items-center justify-center">
              <ImageWithFallback 
                src={testimonial.image} 
                alt={testimonial.author} 
                className="w-full h-full object-cover"
                style={{
                  clipPath: 'circle(50% at 50% 50%)',
                }}
              />
            </div>
            {testimonial.verified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white/20">
                <CheckCircle className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="text-white font-bold text-lg">{testimonial.author}</p>
            <p className="text-white/60 text-sm">{testimonial.role}</p>
            <div className="flex items-center gap-2 text-white/50 text-xs mt-1">
              <MapPin className="w-3 h-3" />
              <span>{testimonial.route}</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
          <div className="text-center">
            <div className="text-white font-bold text-xl">{testimonial.tripCount}</div>
            <div className="text-white/60 text-xs">Trips</div>
          </div>
          <div className="text-center">
            <div className="text-green-400 font-bold text-sm">{testimonial.savings}</div>
            <div className="text-white/60 text-xs">Saved</div>
          </div>
        </div>

        {/* Expand Indicator */}
        <motion.div 
          className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-white/40 group-hover:text-white/70 transition-colors"
          animate={isHovered ? { x: 5 } : { x: 0 }}
        >
          <span>Read Full Story</span>
          <ArrowRight className="w-4 h-4" />
        </motion.div>
      </div>
    </motion.div>
  );
}

// Expanded Testimonial Modal
function ExpandedTestimonial({ testimonial, onClose }: { testimonial: Testimonial; onClose: () => void }) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Video Thumbnail */}
        {testimonial.hasVideo && (
          <div className="relative h-64 bg-gray-900 rounded-t-3xl overflow-hidden">
            {showVideo ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-white text-center">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm opacity-70">Video player would be embedded here</p>
                </div>
              </div>
            ) : (
              <>
                <img 
                  src={testimonial.videoThumbnail} 
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowVideo(true)}
                    className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                  </motion.button>
                </div>
              </>
            )}
          </div>
        )}

        <div className="p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            ✕
          </button>

          {/* User Header */}
          <div className="flex items-start gap-6 mb-6">
            <div className="relative">
              <div className="w-20 h-20 aspect-square rounded-full overflow-hidden border-4 border-primary/20">
                <ImageWithFallback 
                  src={testimonial.image} 
                  alt={testimonial.author} 
                  className="w-full h-full object-cover"
                  style={{
                    clipPath: 'circle(50% at 50% 50%)',
                  }}
                />
              </div>
              {testimonial.verified && (
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-white">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-bold text-gray-900">{testimonial.author}</h3>
                {testimonial.verified && (
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
                    VERIFIED USER
                  </span>
                )}
              </div>
              <p className="text-gray-600 font-medium mb-2">{testimonial.role}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {testimonial.route}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Member since {testimonial.memberSince}
                </span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-6">
            <AnimatedStars rating={testimonial.rating} size="lg" />
          </div>

          {/* Full Review */}
          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Full Review</h4>
            <p className="text-gray-700 leading-relaxed text-lg">
              {testimonial.fullReview}
            </p>
          </div>

          {/* Highlights */}
          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Key Highlights</h4>
            <div className="grid md:grid-cols-2 gap-3">
              {testimonial.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">{testimonial.tripCount}</div>
              <div className="text-sm text-gray-600">Total Trips</div>
            </div>
            <div className="text-center border-x border-gray-200">
              <div className="text-3xl font-bold text-green-600 mb-1">{testimonial.savings}</div>
              <div className="text-sm text-gray-600">Total Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-1">{testimonial.rating}.0</div>
              <div className="text-sm text-gray-600">Rating Given</div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Overall Stats Summary
function StatsSummary() {
  const stats = [
    { label: 'Total Reviews', value: '12,458', icon: MessageSquare, color: 'text-blue-600' },
    { label: 'Average Rating', value: '4.9/5', icon: Star, color: 'text-yellow-500' },
    { label: 'Verified Reviews', value: '98%', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Would Recommend', value: '96%', icon: ThumbsUp, color: 'text-primary' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center"
        >
          <div className={`w-12 h-12 ${stat.color.replace('text-', 'bg-')}/20 rounded-xl flex items-center justify-center mx-auto mb-4`}>
            <stat.icon className={`w-6 h-6 ${stat.color}`} />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
          <div className="text-white/60 text-sm font-medium">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

// Main Enhanced Testimonials Section
export function EnhancedTestimonialsSection() {
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === filter);

  const totalPages = Math.ceil(filteredTestimonials.length / itemsPerPage);
  const displayedTestimonials = filteredTestimonials.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section className="py-24 bg-[#008080] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.5, 0.3, 0.5]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-medium shadow-lg mb-6"
          >
            <Award className="w-4 h-4" />
            <span>Trusted by 50,000+ Travelers</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            What Our Community Says
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Real stories from real travelers who transformed their commute with Wassel
          </motion.p>
        </div>

        {/* Stats Summary */}
        <StatsSummary />

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {[
            { label: 'All Stories', value: 'all' },
            { label: 'Daily Commute', value: 'daily-commute' },
            { label: 'Long Distance', value: 'long-distance' },
            { label: 'Airport Transfers', value: 'airport' },
            { label: 'Recurring Trips', value: 'recurring' }
          ].map((filterOption) => (
            <motion.button
              key={filterOption.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setFilter(filterOption.value);
                setCurrentPage(0);
              }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                filter === filterOption.value
                  ? 'bg-white text-primary shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
              }`}
            >
              {filterOption.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {displayedTestimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                onExpand={() => setSelectedTestimonial(testimonial)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentPage === 0
                  ? 'bg-white/10 text-white/30 cursor-not-allowed'
                  : 'bg-white text-primary hover:bg-white/90 shadow-lg'
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentPage(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentPage === idx
                      ? 'bg-white w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentPage === totalPages - 1
                  ? 'bg-white/10 text-white/30 cursor-not-allowed'
                  : 'bg-white text-primary hover:bg-white/90 shadow-lg'
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-12 border-t border-white/20"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Join Our Growing Community
          </h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Start your journey with Wassel today and experience the difference that thousands of travelers already enjoy.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 text-lg h-14 px-10 rounded-full shadow-2xl transition-all hover:scale-105"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>

      {/* Expanded Testimonial Modal */}
      <AnimatePresence>
        {selectedTestimonial && (
          <ExpandedTestimonial
            testimonial={selectedTestimonial}
            onClose={() => setSelectedTestimonial(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
