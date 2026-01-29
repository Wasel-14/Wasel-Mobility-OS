import wasselLogo from 'figma:asset/1ccf434105a811706fd618a3b652ae052ecf47e1.png';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  animate?: boolean; // Control animation on/off
}

// BlaBlaCar-inspired sizing: optimized for navigation and headers
const sizeMap = {
  xs: 'h-7',   // 28px - Compact mobile headers
  sm: 'h-8',   // 32px - Standard mobile/desktop navigation (BlaBlaCar standard)
  md: 'h-10',  // 40px - Sidebar and prominent headers
  lg: 'h-12',  // 48px - Featured sections
  xl: 'h-16'   // 64px - Auth pages and hero sections
};

export function Logo({ size = 'sm', showText = true, className = '', animate = true }: LogoProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Determine if animation should play
  const shouldAnimate = animate && !prefersReducedMotion && !isHovered;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <motion.img 
        src={wasselLogo} 
        alt="Wassel" 
        className={`${sizeMap[size]} w-auto drop-shadow-md transition-transform duration-300`}
        animate={{ 
          rotate: shouldAnimate ? 360 : 0
        }}
        transition={{
          duration: 10, // 10 seconds per rotation (smooth and premium)
          repeat: shouldAnimate ? Infinity : 0,
          ease: "linear",
          repeatType: "loop"
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.2 }
        }}
      />
      {showText && (
        <div className="flex flex-col justify-center">
          <h3 className="text-primary font-bold leading-none tracking-tight">Wassel</h3>
          <p className="text-[0.65em] text-muted-foreground font-medium leading-none tracking-widest mt-0.5">واصل</p>
        </div>
      )}
    </div>
  );
}