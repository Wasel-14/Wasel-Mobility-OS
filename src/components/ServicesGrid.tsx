import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { serviceCategories, type ServiceCategory, type Service } from '../config/services-hierarchy';
import { useState } from 'react';

export function ServicesGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background blobs for glassmorphism effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50 animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-primary/10 backdrop-blur-md border border-primary/20 rounded-full text-primary font-medium mb-4"
          >
            Our Ecosystem
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300"
          >
            The Complete Super App Ecosystem for Smart Urban Transport & Mobility
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Wassel is an all-in-one transport and mobility app that unifies ride sharing, delivery services, professional logistics, and specialized transport into a single platform. Access every transportation service you need—from daily commutes to luxury chauffeurs—without switching apps.
          </motion.p>
          
          {/* Ecosystem Value Proposition - SEO Optimized */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">One Platform, All Transport Solutions</h3>
              <p className="text-sm text-muted-foreground">
                Eliminate app fatigue. Wassel replaces 6+ separate apps with one integrated transport platform that handles rides, delivery, and logistics seamlessly.
              </p>
            </div>
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Intelligent Network Effect</h3>
              <p className="text-sm text-muted-foreground">
                Every ride shared reduces costs. Every delivery optimizes routes. Our smart urban transit system learns and improves with each journey.
              </p>
            </div>
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Built for Scale & Trust</h3>
              <p className="text-sm text-muted-foreground">
                Enterprise-grade infrastructure with verified users, transparent pricing, and real-time tracking across all transport and delivery services.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Service Categories with Hierarchical View */}
        <div className="space-y-12">
          {serviceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="space-y-6"
            >
              {/* Category Header */}
              <motion.div 
                className="flex items-center gap-4 cursor-pointer group"
                onClick={() => toggleCategory(category.id)}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{category.description} • {category.services.length} services</p>
                </div>
                <motion.div
                  animate={{ rotate: expandedCategories.has(category.id) ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronRight className="w-6 h-6 text-muted-foreground" />
                </motion.div>
              </motion.div>

              {/* Services Grid - Always visible now, but with collapse option */}
              <motion.div
                initial={false}
                animate={{ 
                  height: expandedCategories.has(category.id) ? 0 : 'auto',
                  opacity: expandedCategories.has(category.id) ? 0 : 1 
                }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden' }}
              >
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {category.services.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Service Count Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-xl rounded-full border border-primary/20">
            <span className="text-3xl font-bold text-primary">{serviceCategories.reduce((acc, cat) => acc + cat.services.length, 0)}+</span>
            <span className="text-muted-foreground">Services Across {serviceCategories.length} Categories</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ 
        y: -15, 
        scale: 1.05,
        rotateY: 5,
        transition: { duration: 0.3 } 
      }}
      className="group relative h-64 rounded-2xl overflow-hidden shadow-xl cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-colors" />
        
        {/* Shimmer effect on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.8 }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)'
          }}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <motion.div 
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} p-0.5 mb-4 shadow-2xl`}
          whileHover={{ 
            rotate: [0, -10, 10, -10, 0],
            scale: 1.2
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full h-full bg-black/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <service.icon className="w-6 h-6 text-white" />
          </div>
        </motion.div>
        
        <motion.h3 
          className="text-xl font-bold text-white mb-1"
          whileHover={{ x: 5 }}
          transition={{ duration: 0.2 }}
        >
          {service.name}
        </motion.h3>
        
        <motion.p 
          className="text-sm text-gray-300 line-clamp-2"
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {service.description}
        </motion.p>
        
        <motion.div 
          className="absolute top-4 right-4"
          initial={{ opacity: 0, x: 10, scale: 0.8 }}
          whileHover={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </motion.div>
      </div>
      
      {/* 3D glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          boxShadow: `0 0 40px rgba(0,0,0,0.3), 0 20px 60px rgba(0,0,0,0.4)`,
        }}
      />
    </motion.div>
  );
}