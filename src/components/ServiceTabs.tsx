/**
 * Service Tabs Component
 * 
 * Tabbed navigation for different service categories
 * - Logistics & Transport
 * - Ride Services
 * - Special Needs & Care
 * - Education & Work
 * - Health & Emergency
 * - Lifestyle & Community
 */

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Package, 
  Car, 
  Heart, 
  GraduationCap, 
  Stethoscope, 
  Sparkles 
} from 'lucide-react';
import { LogisticsHub } from './LogisticsHub';
import { RideBooking } from './RideBooking';
import { SpecialCareHub } from './SpecialCareHub';
import { EducationCommute } from './EducationCommute';
import { HealthServices } from './HealthServices';
import { LifestyleServices } from './LifestyleServices';
import { useLanguage } from '../contexts/LanguageContext';

export function ServiceTabs() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('rides');

  const tabs = [
    {
      id: 'rides',
      label: language === 'ar' ? 'خدمات النقل' : 'Ride Services',
      icon: Car,
      component: RideBooking,
    },
    {
      id: 'logistics',
      label: language === 'ar' ? 'الخدمات اللوجستية' : 'Logistics',
      icon: Package,
      component: LogisticsHub,
    },
    {
      id: 'special-care',
      label: language === 'ar' ? 'الاحتياجات الخاصة' : 'Special Care',
      icon: Heart,
      component: SpecialCareHub,
    },
    {
      id: 'education',
      label: language === 'ar' ? 'التعليم والعمل' : 'Education & Work',
      icon: GraduationCap,
      component: EducationCommute,
    },
    {
      id: 'health',
      label: language === 'ar' ? 'الصحة والطوارئ' : 'Health & Emergency',
      icon: Stethoscope,
      component: HealthServices,
    },
    {
      id: 'lifestyle',
      label: language === 'ar' ? 'أسلوب الحياة' : 'Lifestyle',
      icon: Sparkles,
      component: LifestyleServices,
    },
  ];

  return (
    <div className="container mx-auto p-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 gap-2 h-auto p-2 bg-gradient-to-r from-gray-50 to-white">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="flex flex-col items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {tabs.map((tab) => {
          const Component = tab.component;
          return (
            <TabsContent key={tab.id} value={tab.id} className="mt-6">
              <Component />
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
