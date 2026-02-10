import wasselLogo from 'figma:asset/da4c8919d9f7e71040fd3a758750497a3de5b913.png';
import { motion } from 'motion/react';
import { SimplifiedIcon } from './SimplifiedIcon';

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  variant?: 'detailed' | 'simplified' | 'auto';
  onClick?: () => void;
  rolling?: boolean; // New prop for continuous rolling animation
}

// BlaBlaCar-inspired sizing: optimized for navigation and headers
const sizeMap = {
  xs: 'h-7',   // 28px - Compact mobile headers
  sm: 'h-8',   // 32px - Standard mobile/desktop navigation (BlaBlaCar standard)
  md: 'h-10',  // 40px - Sidebar and prominent headers
  lg: 'h-12',  // 48px - Featured sections
  xl: 'h-16'   // 64px - Auth pages and hero sections
};

const iconSizeMap = {
  xs: 'xs' as const,
  sm: 'sm' as const,
  md: 'md' as const,
  lg: 'lg' as const,
  xl: 'lg' as const,
};

/**
 * Smart Logo Component with Three Modes:
 * 
 * 1. DETAILED: Beautiful eco-city illustration (best for large displays)
 * 2. SIMPLIFIED: Minimal icon (best for small sizes, app icons, favicons)
 * 3. AUTO: Intelligently switches based on size (xs/sm = simplified, md/lg/xl = detailed)
 */
export function Logo({ size = 'sm', showText = true, className = '', variant = 'auto', onClick, rolling = false }: LogoProps) {
  // Auto-detect best variant based on size, but override if rolling is true
  const shouldUseSimplified = !rolling && (variant === 'simplified' || 
    (variant === 'auto' && (size === 'xs' || size === 'sm')));

  if (shouldUseSimplified) {
    return (
      <div className={`flex items-center gap-2.5 ${className}`} onClick={onClick}>
        <SimplifiedIcon size={iconSizeMap[size]} />
        {showText && (
          <div className="flex flex-col justify-center">
            <h3 className="text-primary font-bold leading-none tracking-tight">Wassel</h3>
            <p className="text-[0.65em] text-muted-foreground font-medium leading-none tracking-widest mt-0.5">واصل</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`} onClick={onClick}>
      {/* Perfect circular logo - no borders, pure circle */}
      <div className={`${sizeMap[size]} aspect-square rounded-full overflow-hidden flex items-center justify-center`}>
        <motion.img 
          src={wasselLogo} 
          alt="Wassel" 
          className="w-full h-full object-cover"
          style={{
            clipPath: 'circle(50% at 50% 50%)',
            WebkitMaskImage: '-webkit-radial-gradient(circle, white 100%, transparent 100%)',
            maskImage: 'radial-gradient(circle, white 100%, transparent 100%)',
          }}
          animate={{ 
            rotate: rolling ? 360 : 0
          }}
          transition={{
            duration: rolling ? 8 : 0,  // 8 seconds for smooth, cinematic rotation
            repeat: rolling ? Infinity : 0,
            ease: rolling ? [0.45, 0.05, 0.55, 0.95] : "linear",  // Cinematic easeInOut curve
            repeatType: "loop",  // Perfect mathematical loop
          }}
        />
      </div>
      {showText && (
        <div className="flex flex-col justify-center">
          <h3 className="text-primary font-bold leading-none tracking-tight">Wassel</h3>
          <p className="text-[0.65em] text-muted-foreground font-medium leading-none tracking-widest mt-0.5">واصل</p>
        </div>
      )}
    </div>
  );
}