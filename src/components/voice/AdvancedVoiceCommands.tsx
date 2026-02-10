import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, MicOff, Volume2, Settings, Zap, MessageSquare,
  Phone, Navigation, Calendar, MapPin, User, Clock,
  CheckCircle2, Activity, Radio, Sparkles, Brain,
  Send, Pause, Play, SkipForward, Home, Building2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { useLanguage } from '../../contexts/LanguageContext';

interface VoiceCommand {
  id: string;
  command: string;
  commandAr: string;
  category: 'booking' | 'navigation' | 'settings' | 'control';
  icon: any;
  example: string;
  exampleAr: string;
}

interface ConversationMessage {
  id: string;
  type: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export function AdvancedVoiceCommands() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [isListening, setIsListening] = useState(false);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [currentCommand, setCurrentCommand] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [conversation, setConversation] = useState<ConversationMessage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Simulate voice input animation
  useEffect(() => {
    if (isListening) {
      const interval = setInterval(() => {
        setVoiceLevel(Math.random() * 100);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setVoiceLevel(0);
    }
  }, [isListening]);

  const voiceCommands: VoiceCommand[] = [
    {
      id: '1',
      command: 'Book a ride',
      commandAr: 'احجز رحلة',
      category: 'booking',
      icon: MapPin,
      example: 'Book a ride to Mall of Arabia',
      exampleAr: 'احجز رحلة إلى مول العرب'
    },
    {
      id: '2',
      command: 'Schedule trip',
      commandAr: 'جدولة رحلة',
      category: 'booking',
      icon: Calendar,
      example: 'Schedule a trip tomorrow at 9 AM',
      exampleAr: 'جدول رحلة غداً الساعة 9 صباحاً'
    },
    {
      id: '3',
      command: 'Navigate to',
      commandAr: 'انتقل إلى',
      category: 'navigation',
      icon: Navigation,
      example: 'Navigate to the nearest gas station',
      exampleAr: 'انتقل إلى أقرب محطة وقود'
    },
    {
      id: '4',
      command: 'Call driver',
      commandAr: 'اتصل بالسائق',
      category: 'control',
      icon: Phone,
      example: 'Call my driver',
      exampleAr: 'اتصل بسائقي'
    },
    {
      id: '5',
      command: 'Cancel trip',
      commandAr: 'إلغاء الرحلة',
      category: 'control',
      icon: Pause,
      example: 'Cancel my current trip',
      exampleAr: 'ألغِ رحلتي الحالية'
    },
    {
      id: '6',
      command: 'Check balance',
      commandAr: 'تحقق من الرصيد',
      category: 'settings',
      icon: Activity,
      example: 'What is my wallet balance?',
      exampleAr: 'ما هو رصيد محفظتي؟'
    },
    {
      id: '7',
      command: 'Change language',
      commandAr: 'تغيير اللغة',
      category: 'settings',
      icon: Settings,
      example: 'Switch to Arabic',
      exampleAr: 'التبديل إلى الإنجليزية'
    },
    {
      id: '8',
      command: 'Find parking',
      commandAr: 'ابحث عن موقف',
      category: 'navigation',
      icon: Building2,
      example: 'Find parking near my destination',
      exampleAr: 'ابحث عن موقف بالقرب من وجهتي'
    },
    {
      id: '9',
      command: 'Repeat last trip',
      commandAr: 'كرر آخر رحلة',
      category: 'booking',
      icon: SkipForward,
      example: 'Book the same trip as yesterday',
      exampleAr: 'احجز نفس رحلة الأمس'
    },
    {
      id: '10',
      command: 'Go home',
      commandAr: 'اذهب للمنزل',
      category: 'navigation',
      icon: Home,
      example: 'Take me home',
      exampleAr: 'خذني إلى المنزل'
    }
  ];

  const sampleConversations = [
    {
      user: isRTL ? 'احجز رحلة إلى المطار' : 'Book a ride to the airport',
      assistant: isRTL ? 'بالطبع! متى تريد المغادرة؟' : 'Sure! When would you like to depart?'
    },
    {
      user: isRTL ? 'في غضون 15 دقيقة' : 'In 15 minutes',
      assistant: isRTL ? 'ممتاز. وجدت سائقاً على بعد 3 دقائق. تأكيد الحجز؟' : 'Great. Found a driver 3 minutes away. Confirm booking?'
    },
    {
      user: isRTL ? 'نعم، احجز' : 'Yes, book it',
      assistant: isRTL ? '✓ تم! رحلتك محجوزة. رقم الرحلة #12345' : '✓ Done! Your ride is booked. Trip #12345'
    }
  ];

  const handleVoiceCommand = () => {
    setIsListening(!isListening);
    
    if (!isListening) {
      // Simulate listening
      setTimeout(() => {
        setIsProcessing(true);
        setCurrentCommand(isRTL ? 'احجز رحلة إلى مول العرب' : 'Book a ride to Mall of Arabia');
        setConfidence(95);
        
        setTimeout(() => {
          setIsProcessing(false);
          const newMessage: ConversationMessage = {
            id: Date.now().toString(),
            type: 'user',
            text: currentCommand,
            timestamp: new Date()
          };
          const response: ConversationMessage = {
            id: (Date.now() + 1).toString(),
            type: 'assistant',
            text: isRTL ? 'بالطبع! متى تريد المغادرة؟' : 'Sure! When would you like to depart?',
            timestamp: new Date()
          };
          setConversation([...conversation, newMessage, response]);
          setIsListening(false);
        }, 2000);
      }, 3000);
    }
  };

  const filteredCommands = selectedCategory === 'all' 
    ? voiceCommands 
    : voiceCommands.filter(cmd => cmd.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl">
              <Mic className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {isRTL ? 'الأوامر الصوتية المتقدمة' : 'Advanced Voice Commands'}
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {isRTL 
              ? 'حجز بدون استخدام اليدين مع معالجة اللغة الطبيعية المتقدمة والوعي السياقي'
              : 'Hands-free booking with advanced natural language processing and context awareness'}
          </p>
          <div className="flex items-center justify-center gap-2">
            <Badge className="bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400">
              <Radio className="w-3 h-3 mr-1" />
              {isRTL ? 'متصل - معالجة صوتية نشطة' : 'Connected - Voice Processing Active'}
            </Badge>
            <Badge className="bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-900/30 dark:text-blue-400">
              <Brain className="w-3 h-3 mr-1" />
              {isRTL ? 'AI NLP متاح' : 'AI NLP Available'}
            </Badge>
          </div>
        </motion.div>

        {/* Main Voice Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Voice Control Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Voice Visualizer */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="overflow-hidden">
                <CardContent className="p-8">
                  <div className="text-center space-y-6">
                    {/* Microphone Button */}
                    <motion.button
                      className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center shadow-2xl ${
                        isListening 
                          ? 'bg-gradient-to-br from-red-500 to-pink-600' 
                          : 'bg-gradient-to-br from-purple-500 to-blue-600'
                      }`}
                      onClick={handleVoiceCommand}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      animate={isListening ? {
                        boxShadow: [
                          '0 0 0 0 rgba(147, 51, 234, 0.7)',
                          '0 0 0 20px rgba(147, 51, 234, 0)',
                          '0 0 0 0 rgba(147, 51, 234, 0)'
                        ]
                      } : {}}
                      transition={{
                        boxShadow: {
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                      }}
                    >
                      {isListening ? (
                        <Mic className="w-16 h-16 text-white" />
                      ) : (
                        <MicOff className="w-16 h-16 text-white" />
                      )}
                    </motion.button>

                    {/* Status Text */}
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold">
                        {isListening 
                          ? (isRTL ? 'أنا أستمع...' : 'I\'m listening...')
                          : isProcessing
                          ? (isRTL ? 'جارٍ المعالجة...' : 'Processing...')
                          : (isRTL ? 'اضغط للتحدث' : 'Tap to speak')
                        }
                      </h3>
                      <p className="text-muted-foreground">
                        {isRTL 
                          ? 'استخدم الأوامر الصوتية الطبيعية لحجز الرحلات والتحكم في التطبيق'
                          : 'Use natural voice commands to book rides and control the app'}
                      </p>
                    </div>

                    {/* Voice Level Visualizer */}
                    {isListening && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center justify-center gap-2 h-24"
                      >
                        {Array.from({ length: 20 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-2 bg-gradient-to-t from-purple-500 to-blue-600 rounded-full"
                            animate={{
                              height: `${Math.random() * voiceLevel}%`
                            }}
                            transition={{
                              duration: 0.1,
                              ease: "easeInOut"
                            }}
                          />
                        ))}
                      </motion.div>
                    )}

                    {/* Current Command Display */}
                    <AnimatePresence>
                      {currentCommand && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">
                              {isRTL ? 'سمعت:' : 'I heard:'}
                            </span>
                            <Badge className="bg-green-100 text-green-700">
                              {confidence}% {isRTL ? 'دقة' : 'confidence'}
                            </Badge>
                          </div>
                          <p className="font-semibold text-lg">{currentCommand}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Processing Indicator */}
                    {isProcessing && (
                      <div className="flex items-center justify-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Brain className="w-6 h-6 text-purple-600" />
                        </motion.div>
                        <span className="text-sm text-muted-foreground">
                          {isRTL ? 'معالجة باستخدام AI NLP...' : 'Processing with AI NLP...'}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Conversation History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                  {isRTL ? 'سجل المحادثة' : 'Conversation History'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                {conversation.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>{isRTL ? 'لا توجد محادثات بعد' : 'No conversations yet'}</p>
                    <p className="text-sm">{isRTL ? 'ابدأ بقول أمر صوتي' : 'Start by saying a voice command'}</p>
                  </div>
                ) : (
                  conversation.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.type === 'user'
                          ? 'bg-gradient-to-br from-purple-500 to-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                      }`}>
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-purple-100' : 'text-gray-500'}`}>
                          {msg.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </motion.div>
                  ))
                )}

                {/* Sample Conversation */}
                {conversation.length === 0 && (
                  <div className="mt-6 space-y-3">
                    <p className="text-sm font-semibold text-muted-foreground text-center">
                      {isRTL ? 'مثال على محادثة:' : 'Example Conversation:'}
                    </p>
                    {sampleConversations.map((conv, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-end">
                          <div className="max-w-[80%] p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 text-white opacity-60">
                            <p className="text-sm">{conv.user}</p>
                          </div>
                        </div>
                        <div className="flex justify-start">
                          <div className="max-w-[80%] p-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 opacity-60">
                            <p className="text-sm">{conv.assistant}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Voice Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  {isRTL ? 'حالة الصوت' : 'Voice Status'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'الميكروفون' : 'Microphone'}</span>
                  <Badge className={isListening ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                    {isListening ? (isRTL ? 'نشط' : 'Active') : (isRTL ? 'غير نشط' : 'Inactive')}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'معالجة NLP' : 'NLP Processing'}</span>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'الدقة' : 'Accuracy'}</span>
                  <span className="font-semibold text-green-600">98%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{isRTL ? 'اللغة' : 'Language'}</span>
                  <span className="font-semibold">{isRTL ? 'عربي' : 'English'}</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Commands */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  {isRTL ? 'أوامر سريعة' : 'Quick Commands'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['all', 'booking', 'navigation', 'control', 'settings'].map((cat) => (
                    <Button
                      key={cat}
                      variant={selectedCategory === cat ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat === 'all' ? (isRTL ? 'الكل' : 'All') :
                       cat === 'booking' ? (isRTL ? 'حجز' : 'Booking') :
                       cat === 'navigation' ? (isRTL ? 'ملاحة' : 'Navigation') :
                       cat === 'control' ? (isRTL ? 'تحكم' : 'Control') :
                       (isRTL ? 'إعدادات' : 'Settings')}
                    </Button>
                  ))}
                </div>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredCommands.map((cmd) => (
                    <div key={cmd.id} className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer group">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg group-hover:bg-purple-200 dark:group-hover:bg-purple-800/30 transition-colors">
                          <cmd.icon className="w-4 h-4 text-purple-600" />
                        </div>
                        <span className="font-semibold text-sm">{isRTL ? cmd.commandAr : cmd.command}</span>
                      </div>
                      <p className="text-xs text-muted-foreground ml-11">
                        {isRTL ? cmd.exampleAr : cmd.example}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Voice Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-600" />
                  {isRTL ? 'إعدادات الصوت' : 'Voice Settings'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" variant="outline" size="sm">
                  <Volume2 className="w-4 h-4 mr-2" />
                  {isRTL ? 'حساسية الميكروفون' : 'Mic Sensitivity'}
                </Button>
                <Button className="w-full" variant="outline" size="sm">
                  <Brain className="w-4 h-4 mr-2" />
                  {isRTL ? 'تدريب النموذج' : 'Train Model'}
                </Button>
                <Button className="w-full" variant="outline" size="sm">
                  <Clock className="w-4 h-4 mr-2" />
                  {isRTL ? 'مهلة الاستماع' : 'Listening Timeout'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { 
              icon: Brain, 
              title: 'Natural Language', 
              titleAr: 'لغة طبيعية',
              desc: 'AI-powered NLP',
              descAr: 'معالجة طبيعية بالذكاء الاصطناعي'
            },
            { 
              icon: Zap, 
              title: 'Hands-Free', 
              titleAr: 'بدون استخدام اليدين',
              desc: 'Complete voice control',
              descAr: 'تحكم صوتي كامل'
            },
            { 
              icon: MessageSquare, 
              title: 'Context Aware', 
              titleAr: 'وعي سياقي',
              desc: 'Multi-step commands',
              descAr: 'أوامر متعددة الخطوات'
            },
            { 
              icon: CheckCircle2, 
              title: '98% Accuracy', 
              titleAr: 'دقة 98٪',
              desc: 'High precision recognition',
              descAr: 'تعرف عالي الدقة'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{isRTL ? feature.titleAr : feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{isRTL ? feature.descAr : feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
