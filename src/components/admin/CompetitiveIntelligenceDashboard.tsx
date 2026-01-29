import { useState } from 'react';
import { motion } from 'motion/react';
import { Crosshair, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

export function CompetitiveIntelligenceDashboard() {
  const { language } = useLanguage();

  const pricingData = [
    { name: 'Mon', Us: 45, Uber: 48, Careem: 47 },
    { name: 'Tue', Us: 44, Uber: 49, Careem: 46 },
    { name: 'Wed', Us: 46, Uber: 52, Careem: 50 },
    { name: 'Thu', Us: 48, Uber: 55, Careem: 52 },
    { name: 'Fri', Us: 55, Uber: 65, Careem: 60 },
    { name: 'Sat', Us: 58, Uber: 68, Careem: 62 },
    { name: 'Sun', Us: 50, Uber: 55, Careem: 53 },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1800px] mx-auto">
      <h1 className="text-3xl font-bold flex items-center gap-3">
        <Crosshair className="w-8 h-8 text-primary" />
        {language === 'ar' ? 'ذكاء المنافسين' : 'Competitive Intelligence'}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
           <div className="text-sm text-gray-500 mb-1">Our Price Index</div>
           <div className="text-3xl font-bold text-green-600">0.92x</div>
           <div className="text-xs text-gray-400 mt-2">vs Market Average</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
           <div className="text-sm text-gray-500 mb-1">Market Share Est.</div>
           <div className="text-3xl font-bold text-blue-600">12.5%</div>
           <div className="text-xs text-gray-400 mt-2">+1.2% this month</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
           <div className="text-sm text-gray-500 mb-1">Feature Parity</div>
           <div className="text-3xl font-bold text-purple-600">95%</div>
           <div className="text-xs text-gray-400 mt-2">Top Features Implemented</div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
         <h3 className="text-lg font-bold mb-4">Pricing Comparison (Avg Trip)</h3>
         <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
               <LineChart data={pricingData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Us" stroke="#3b82f6" strokeWidth={3} />
                  <Line type="monotone" dataKey="Uber" stroke="#000000" strokeWidth={2} strokeDasharray="5 5" />
                  <Line type="monotone" dataKey="Careem" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" />
               </LineChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
}
