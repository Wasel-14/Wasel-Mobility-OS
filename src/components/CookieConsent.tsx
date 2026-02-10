/**
 * Cookie Consent Banner
 * GDPR/CCPA compliant cookie consent management
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cookie, Shield, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Switch } from './ui/switch';
import { useTranslation } from './hooks/useTranslation';

interface CookiePreferences {
  necessary: boolean; // Always true
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

export function CookieConsent() {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    functional: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    } else {
      // Load saved preferences
      try {
        const saved = JSON.parse(consent);
        setPreferences(saved);
      } catch (error) {
        console.error('Failed to parse cookie preferences:', error);
      }
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
    };
    savePreferences(allAccepted);
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    const necessaryOnly: CookiePreferences = {
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    };
    savePreferences(necessaryOnly);
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    savePreferences(preferences);
    setShowBanner(false);
    setShowSettings(false);
  };

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem('cookie-consent', JSON.stringify(prefs));
    localStorage.setItem('cookie-consent-date', new Date().toISOString());

    // Apply preferences
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: prefs.analytics ? 'granted' : 'denied',
        ad_storage: prefs.marketing ? 'granted' : 'denied',
        functionality_storage: prefs.functional ? 'granted' : 'denied',
      });
    }

    // Dispatch custom event
    window.dispatchEvent(
      new CustomEvent('cookieConsent', { detail: prefs })
    );
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            onClick={() => setShowSettings(false)}
          />

          {/* Banner */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          >
            <Card className="max-w-4xl mx-auto shadow-2xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Cookie className="h-6 w-6 text-primary" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {t('cookies.title')}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {t('cookies.description')}
                    </p>

                    {/* Settings Panel */}
                    {showSettings && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mb-4 space-y-3 overflow-hidden"
                      >
                        {/* Necessary Cookies */}
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Shield className="h-4 w-4 text-green-600" />
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                                {t('cookies.necessary')}
                              </h4>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {t('cookies.necessary_desc')}
                            </p>
                          </div>
                          <Switch checked={true} disabled />
                        </div>

                        {/* Functional Cookies */}
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                              {t('cookies.functional')}
                            </h4>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {t('cookies.functional_desc')}
                            </p>
                          </div>
                          <Switch
                            checked={preferences.functional}
                            onCheckedChange={(checked) =>
                              setPreferences({ ...preferences, functional: checked })
                            }
                          />
                        </div>

                        {/* Analytics Cookies */}
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                              {t('cookies.analytics')}
                            </h4>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {t('cookies.analytics_desc')}
                            </p>
                          </div>
                          <Switch
                            checked={preferences.analytics}
                            onCheckedChange={(checked) =>
                              setPreferences({ ...preferences, analytics: checked })
                            }
                          />
                        </div>

                        {/* Marketing Cookies */}
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                              {t('cookies.marketing')}
                            </h4>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {t('cookies.marketing_desc')}
                            </p>
                          </div>
                          <Switch
                            checked={preferences.marketing}
                            onCheckedChange={(checked) =>
                              setPreferences({ ...preferences, marketing: checked })
                            }
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {!showSettings ? (
                        <>
                          <Button onClick={handleAcceptAll} size="sm">
                            {t('cookies.accept_all')}
                          </Button>
                          <Button
                            onClick={handleRejectAll}
                            variant="outline"
                            size="sm"
                          >
                            {t('cookies.reject_all')}
                          </Button>
                          <Button
                            onClick={() => setShowSettings(true)}
                            variant="ghost"
                            size="sm"
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            {t('cookies.customize')}
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button onClick={handleSavePreferences} size="sm">
                            {t('cookies.save_preferences')}
                          </Button>
                          <Button
                            onClick={() => setShowSettings(false)}
                            variant="outline"
                            size="sm"
                          >
                            {t('common.cancel')}
                          </Button>
                        </>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                      {t('cookies.learn_more')}{' '}
                      <a
                        href="/app/legal/privacy"
                        className="text-primary hover:underline"
                      >
                        {t('cookies.privacy_policy')}
                      </a>
                    </p>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleRejectAll}
                    className="flex-shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
