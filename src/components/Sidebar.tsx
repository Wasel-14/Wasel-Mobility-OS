import {
  LayoutDashboard,
  Navigation2,
  Route,
  MessagesSquare,
  CreditCard,
  Sparkles,
  UserCog,
  BarChart3,
  Heart,
  ShieldCheck,
  RefreshCcw,
  BadgePercent,
  Repeat,
  UserRoundPlus,
  Settings,
  Building2,
  PackageCheck,
  CalendarDays,
  BadgeCheck,
  Gift,
  CircleX,
  Wallet,
  LogOut
} from 'lucide-react';
import { Logo } from './Logo';
import { Separator } from './ui/separator';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './ui/utils';
import { toast } from 'sonner@2.0.3';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const mainMenuItems = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'find-ride', icon: Navigation2 },
  { id: 'offer-ride', icon: Route },
  { id: 'package-delivery', icon: PackageCheck },
  { id: 'my-trips', icon: CalendarDays },
  { id: 'recurring', icon: Repeat },
  { id: 'messages', icon: MessagesSquare },
  { id: 'favorites', icon: Heart },
];

const accountMenuItems = [
  { id: 'profile', icon: UserCog },
  { id: 'analytics', icon: BarChart3 },
  { id: 'payments', icon: CreditCard },
  { id: 'payment-gateways', icon: Wallet },
  // Notifications removed from menu as requested
  // { id: 'notifications', icon: BellDot },
  { id: 'verification', icon: BadgeCheck },
  { id: 'safety', icon: ShieldCheck },
  { id: 'referrals', icon: Gift },
  { id: 'business', icon: Building2 },
  { id: 'settings', icon: Settings },
];

export function Sidebar({ currentPage, onNavigate, isOpen, onClose }: SidebarProps) {
  const { t, language } = useLanguage();
  const { signOut } = useAuth();

  const handleNavigate = (page: string) => {
    onNavigate(page);
    onClose();
  };

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success(language === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully');
      onClose();
    } catch (error) {
      toast.error(language === 'ar' ? 'فشل تسجيل الخروج' : 'Failed to logout');
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          [language === 'ar' ? 'right' : 'left']: isOpen ? 0 : language === 'ar' ? '100%' : '-100%',
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          "fixed lg:static inset-y-0 z-50 w-64",
          "bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl",
          "border-gray-200/50 dark:border-gray-800/50",
          "shadow-2xl lg:shadow-none",
          language === 'ar' ? 'border-l lg:border-l' : 'border-r lg:border-r',
          "lg:translate-x-0 lg:bg-white lg:dark:bg-gray-900"
        )}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50 flex items-center justify-between backdrop-blur-xl">
            <Logo size="sm" rolling={true} />
            <button 
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100/80 dark:hover:bg-gray-800/80 rounded-lg transition-all active:scale-95"
              aria-label="Close menu"
            >
              <CircleX className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <div className="space-y-1">
              {mainMenuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    onClick={() => handleNavigate(item.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg',
                      'transition-all duration-200',
                      'group relative overflow-hidden',
                      isActive 
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/80'
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary rounded-lg"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <Icon className={cn('w-5 h-5 relative z-10', isActive && 'animate-pulse')} />
                    <span className="relative z-10 font-medium">{t(`sidebar.${item.id.replace('-', '')}`)}</span>
                  </motion.button>
                );
              })}
            </div>

            <Separator className="my-4 bg-gray-200/50 dark:bg-gray-800/50" />

            <div className="space-y-1">
              <p className="px-4 text-xs text-muted-foreground uppercase tracking-wider mb-2 font-semibold">
                {language === 'ar' ? 'الحساب' : 'Account'}
              </p>
              {accountMenuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: (mainMenuItems.length + index) * 0.05 }}
                    onClick={() => handleNavigate(item.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg',
                      'transition-all duration-200',
                      'group relative overflow-hidden',
                      isActive 
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/80'
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary rounded-lg"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <Icon className={cn('w-5 h-5 relative z-10', isActive && 'animate-pulse')} />
                    <span className="relative z-10 font-medium">{t(`sidebar.${item.id.replace('-', '')}`)}</span>
                  </motion.button>
                );
              })}
            </div>
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 backdrop-blur-xl">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              onClick={handleLogout}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg',
                'transition-all duration-200',
                'text-red-600 dark:text-red-400',
                'hover:bg-red-50 dark:hover:bg-red-900/20',
                'active:scale-95'
              )}
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">{t('auth.signOut')}</span>
            </motion.button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}