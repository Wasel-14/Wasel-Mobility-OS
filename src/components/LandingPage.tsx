import { motion } from 'motion/react';
import { MoveRight, UsersRound, ShieldCheck, CircleDollarSign, Sprout, Sparkles, Star, MapPin, Apple, PlayCircle, TrendingUp, Users, Car, Leaf, Clock, Award, CheckCircle, MessageSquare, Play, ThumbsUp, ArrowRight, Zap, Heart, Shield, DollarSign, Calendar, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Logo } from './Logo';
import { ServicesGrid } from './ServicesGrid';
import wasselLogo from 'figma:asset/da4c8919d9f7e71040fd3a758750497a3de5b913.png';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Wordmark } from './Wordmark';
import { useState, useEffect } from 'react';
import { EnhancedFeaturesSection } from './EnhancedFeaturesSection';
import { EnhancedTestimonialsSection } from './EnhancedTestimonialsSection';
import { EnhancedServicesShowcase } from './EnhancedServicesShowcase';
import { EnhancedTripOptions } from './EnhancedTripOptions';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        {/* Floating orbs with 3D effect */}
        <motion.div 
          className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-[#008080]/20 to-teal-500/10 rounded-full blur-[100px]"
          animate={{
            y: [0, 100, 0],
            x: [0, 50, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-[#607D4B]/20 to-green-500/10 rounded-full blur-[100px]"
          animate={{
            y: [0, -100, 0],
            x: [0, -50, 0],
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-gradient-to-br from-[#800020]/10 to-rose-500/5 rounded-full blur-[80px]"
          animate={{
            y: [0, -50, 0],
            x: [0, 100, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-teal-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 2, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      {/* Glass Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Logo size="sm" rolling={true} />
          <div className="flex items-center gap-2 sm:gap-4">
            <Button 
              variant="ghost" 
              onClick={onLogin} 
              className="hover:bg-primary/10 text-gray-700 hover:text-primary transition-all active:scale-95 text-sm sm:text-base px-3 sm:px-4"
            >
              Sign In
            </Button>
            <Button 
              className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4" 
              onClick={onGetStarted}
            >
              Get Started
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 relative z-10"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md border border-primary/20 rounded-full text-primary text-sm font-medium shadow-sm">
                <Sparkles className="w-4 h-4" />
                <span>Next-Generation Mobility</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-bold leading-tight tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                  Share Your
                </span>
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-teal-500 to-secondary">
                  Journey
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Connect with travelers, save money, and reduce your carbon footprint with Wassel's smart AI-powered platform across the Middle East.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-lg h-16 px-8 rounded-2xl shadow-xl shadow-primary/25 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
                  onClick={onGetStarted}
                >
                  Start Your Journey
                  <MoveRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg h-16 px-8 rounded-2xl border-2 border-primary/20 text-primary hover:bg-primary/5 backdrop-blur-sm"
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Services
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-8 border-t border-gray-100">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 aspect-square rounded-full overflow-hidden border-2 border-white bg-gray-200 flex items-center justify-center">
                      <ImageWithFallback 
                        src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                        alt="User"
                        className="w-full h-full object-cover"
                        style={{
                          clipPath: 'circle(50% at 50% 50%)',
                        }}
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 aspect-square rounded-full border-2 border-white bg-primary flex items-center justify-center text-white text-xs font-bold">
                    +50k
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-sm text-gray-600 font-medium">Trusted by 50K+ Users</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50, rotateY: 20 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1 }}
              className="relative perspective-1000 flex items-center justify-center"
            >
              {/* Perfect Circle Hero - No borders, no containers, pure circular brand element */}
              <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
                {/* Subtle ambient glow behind circle */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl scale-110" />
                
                {/* Perfect circular logo with cinematic rolling animation */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                    <motion.img 
                      src={wasselLogo} 
                      alt="Wassel Eco-City" 
                      className="w-full h-full object-cover scale-100" 
                      style={{
                        clipPath: 'circle(50% at 50% 50%)',
                        WebkitMaskImage: '-webkit-radial-gradient(circle, white 100%, transparent 100%)',
                        maskImage: 'radial-gradient(circle, white 100%, transparent 100%)',
                      }}
                      animate={{ 
                        rotate: 360
                      }}
                      transition={{
                        duration: 16,  // 16 seconds for ultra-smooth, slower cinematic rotation
                        repeat: Infinity,
                        ease: [0.45, 0.05, 0.55, 0.95],  // Cinematic easeInOut curve
                        repeatType: "loop",  // Perfect mathematical loop
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <div id="services">
        <EnhancedServicesShowcase />
      </div>

      {/* Enhanced Trip Options */}
      <EnhancedTripOptions />

      {/* Enhanced Features Section */}
      <EnhancedFeaturesSection />

      {/* Testimonials */}
      <EnhancedTestimonialsSection />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent to-pink-700" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Ready to Start Your Journey?</h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join Wassel today and experience the future of mobility in the Middle East. Fast, safe, and affordable.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-accent hover:bg-gray-100 text-lg h-16 px-10 rounded-full shadow-2xl transition-all hover:scale-105"
              onClick={onGetStarted}
            >
              Get Started Now
              <MoveRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-6">
              <Logo size="md" className="[&_h3]:text-white [&_p]:text-gray-400" rolling={true} />
              <p className="text-gray-400 leading-relaxed">
                Connecting travelers across the Middle East with smart, sustainable, and affordable mobility solutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Support</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Download App</h4>
              <p className="text-gray-400 mb-6 leading-relaxed">Get the best experience on your mobile device.</p>
              <div className="space-y-3">
                {/* App Store Button - Following Apple Human Interface Guidelines */}
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 w-full bg-white hover:bg-gray-100 text-black px-4 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl group"
                >
                  <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <Apple className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-xs text-gray-600 leading-none">Download on the</p>
                    <p className="text-lg font-semibold leading-tight">App Store</p>
                  </div>
                </motion.a>

                {/* Google Play Button - Following Material Design Guidelines */}
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 w-full bg-white hover:bg-gray-100 text-black px-4 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl group"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-[#34A853] via-[#4285F4] to-[#EA4335] rounded-lg flex items-center justify-center flex-shrink-0">
                    <PlayCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-xs text-gray-600 leading-none">GET IT ON</p>
                    <p className="text-lg font-semibold leading-tight">Google Play</p>
                  </div>
                </motion.a>
              </div>

              {/* QR Code or Additional Info */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-xs text-gray-500 text-center">
                  Scan QR code in-store or download directly
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; 2025 Wassel Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}