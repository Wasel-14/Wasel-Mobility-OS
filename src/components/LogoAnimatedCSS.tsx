import wasselLogo from 'figma:asset/1ccf434105a811706fd618a3b652ae052ecf47e1.png';

interface LogoAnimatedCSSProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  animate?: boolean;
}

// BlaBlaCar-inspired sizing: optimized for navigation and headers
const sizeMap = {
  xs: 'h-7',   // 28px - Compact mobile headers
  sm: 'h-8',   // 32px - Standard mobile/desktop navigation
  md: 'h-10',  // 40px - Sidebar and prominent headers
  lg: 'h-12',  // 48px - Featured sections
  xl: 'h-16'   // 64px - Auth pages and hero sections
};

/**
 * CSS-only animated logo (more performant, no JavaScript overhead)
 * Animation respects prefers-reduced-motion automatically via CSS
 */
export function LogoAnimatedCSS({ 
  size = 'sm', 
  showText = true, 
  className = '', 
  animate = true 
}: LogoAnimatedCSSProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="logo-icon-wrapper group">
        <img 
          src={wasselLogo} 
          alt="Wassel" 
          className={`
            ${sizeMap[size]} 
            w-auto 
            drop-shadow-md 
            ${animate ? 'logo-rotate' : ''}
            transition-transform duration-200
            group-hover:scale-105
          `}
        />
      </div>
      {showText && (
        <div className="flex flex-col justify-center">
          <h3 className="text-primary font-bold leading-none tracking-tight">Wassel</h3>
          <p className="text-[0.65em] text-muted-foreground font-medium leading-none tracking-widest mt-0.5">واصل</p>
        </div>
      )}

      {/* Inline styles for animation */}
      <style>{`
        @keyframes logo-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .logo-rotate {
          animation: logo-spin 10s linear infinite;
        }

        /* Pause on hover */
        .logo-icon-wrapper:hover .logo-rotate {
          animation-play-state: paused;
        }

        /* Respect reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
          .logo-rotate {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
