import { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Video, Podcast, BookOpen, Gamepad2, Radio, Wifi, Volume2, Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { useLanguage } from '../../contexts/LanguageContext';

export function InRideEntertainment() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [activeTab, setActiveTab] = useState<'music' | 'video' | 'podcast' | 'games'>('music');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([70]);

  const musicPlaylists = [
    { name: 'Chill Vibes', nameAr: 'أجواء هادئة', tracks: 45, image: '🎵' },
    { name: 'Workout Mix', nameAr: 'تمارين', tracks: 32, image: '💪' },
    { name: 'Arabic Hits', nameAr: 'أغاني عربية', tracks: 50, image: '🎤' },
    { name: 'Road Trip', nameAr: 'رحلة', tracks: 38, image: '🚗' },
  ];

  const videos = [
    { title: 'Travel Vlogs', titleAr: 'فلوقات سفر', duration: '15 min', image: '🌍' },
    { title: 'Comedy Shorts', titleAr: 'كوميديا', duration: '5 min', image: '😄' },
    { title: 'News Highlights', titleAr: 'أخبار', duration: '10 min', image: '📰' },
  ];

  const podcasts = [
    { title: 'Tech Talk', titleAr: 'حديث تقني', episodes: 120, image: '💻' },
    { title: 'Business Insights', titleAr: 'رؤى أعمال', episodes: 85, image: '📊' },
    { title: 'Arabic Stories', titleAr: 'قصص عربية', episodes: 95, image: '📖' },
  ];

  const games = [
    { name: 'Word Puzzle', nameAr: 'ألغاز كلمات', icon: '🧩' },
    { name: 'Trivia Quiz', nameAr: 'أسئلة ثقافية', icon: '🎯' },
    { name: 'Memory Match', nameAr: 'مطابقة الذاكرة', icon: '🎴' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900 dark:to-pink-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl">
              <Music className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {isRTL ? 'الترفيه أثناء الرحلة' : 'In-Ride Entertainment'}
            </h1>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Wifi className="w-4 h-4 text-green-500" />
            <span>{isRTL ? 'متصل بواي فاي السيارة' : 'Connected to car Wi-Fi'}</span>
          </div>
        </motion.div>

        <div className="flex gap-2 bg-white dark:bg-gray-800 p-1.5 rounded-xl shadow-sm overflow-x-auto">
          {[
            { id: 'music', icon: Music, label: isRTL ? 'موسيقى' : 'Music' },
            { id: 'video', icon: Video, label: isRTL ? 'فيديو' : 'Video' },
            { id: 'podcast', icon: Podcast, label: isRTL ? 'بودكاست' : 'Podcasts' },
            { id: 'games', icon: Gamepad2, label: isRTL ? 'ألعاب' : 'Games' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </div>
            </button>
          ))}
        </div>

        {activeTab === 'music' && (
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🎵</div>
                  <div>
                    <h3 className="text-2xl font-bold">Chill Vibes</h3>
                    <p className="text-purple-100">Now Playing</p>
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                      <SkipBack className="w-6 h-6" />
                    </Button>
                    <Button 
                      size="icon" 
                      className="w-14 h-14 rounded-full bg-white text-purple-600 hover:bg-purple-100"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                      <SkipForward className="w-6 h-6" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5" />
                    <Slider value={volume} onValueChange={setVolume} max={100} className="flex-1" />
                    <span className="w-10">{volume}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{isRTL ? 'قوائم التشغيل' : 'Playlists'}</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {musicPlaylists.map((playlist, index) => (
                  <div key={index} className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg text-center cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="text-4xl mb-2">{playlist.image}</div>
                    <h3 className="font-semibold">{isRTL ? playlist.nameAr : playlist.name}</h3>
                    <p className="text-sm text-muted-foreground">{playlist.tracks} {isRTL ? 'أغنية' : 'tracks'}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'video' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {videos.map((video, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="text-6xl">{video.image}</div>
                  <h3 className="font-semibold text-lg">{isRTL ? video.titleAr : video.title}</h3>
                  <p className="text-sm text-muted-foreground">{video.duration}</p>
                  <Button className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    {isRTL ? 'مشاهدة' : 'Watch'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'podcast' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {podcasts.map((podcast, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="text-6xl">{podcast.image}</div>
                  <h3 className="font-semibold text-lg">{isRTL ? podcast.titleAr : podcast.title}</h3>
                  <p className="text-sm text-muted-foreground">{podcast.episodes} {isRTL ? 'حلقة' : 'episodes'}</p>
                  <Button className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    {isRTL ? 'استمع' : 'Listen'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'games' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {games.map((game, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="text-6xl">{game.icon}</div>
                  <h3 className="font-semibold text-lg">{isRTL ? game.nameAr : game.name}</h3>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600">
                    <Gamepad2 className="w-4 h-4 mr-2" />
                    {isRTL ? 'العب' : 'Play'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
