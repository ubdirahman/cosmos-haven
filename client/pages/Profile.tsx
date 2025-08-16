import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Settings, Heart, BookOpen, Clock, Star, Award, Code, Sparkles, Globe, Zap } from 'lucide-react';

const Profile = () => {
  const achievements = [
    { label: 'Suurado la akhriyay', value: '47', icon: '📖', color: 'from-emerald-500 to-emerald-600' },
    { label: 'Gabayo la dhageystay', value: '89', icon: '🎵', color: 'from-amber-500 to-amber-600' },
    { label: 'Buugaag la akhriyay', value: '23', icon: '📚', color: 'from-blue-500 to-blue-600' },
    { label: 'Maalmo ka socda', value: '156', icon: '📅', color: 'from-purple-500 to-purple-600' }
  ];

  const developerStats = [
    { label: 'Lines of Code', value: '50,000+', icon: '💻' },
    { label: 'Features Built', value: '200+', icon: '⚡' },
    { label: 'Users Served', value: '10,000+', icon: '👥' },
    { label: 'Countries Reached', value: '25+', icon: '🌍' }
  ];

  const techStack = [
    'React', 'TypeScript', 'Node.js', 'TailwindCSS', 'Vite', 'Express'
  ];

  const recentActivity = [
    { action: 'Ku daray audio player cusub', time: '2 saacadood ka hor', icon: '🎵', type: 'development' },
    { action: 'Akhriyay Suuratul Yaasiin', time: '4 saacadood ka hor', icon: '📖', type: 'spiritual' },
    { action: 'Hagaajiyay chatbot responses', time: '1 maalin ka hor', icon: '🤖', type: 'development' },
    { action: 'Dhageystay gabayga "Ragow"', time: '2 maalmood ka hor', icon: '🎭', type: 'cultural' },
    { action: 'Released version 2.0', time: '1 todobaad ka hor', icon: '🚀', type: 'development' }
  ];

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header with Islamic Greeting */}
      <div className="text-center space-y-4">
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl ring-4 ring-white">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="absolute -top-2 -right-8 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Crown className="w-4 h-4 text-white" />
          </div>
        </div>
        
        {/* Islamic Acknowledgment */}
        <div className="bg-gradient-to-r from-emerald-50 via-blue-50 to-purple-50 p-6 rounded-2xl border border-emerald-200 shadow-lg">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </h2>
            <p className="text-emerald-600 font-semibold">Bismillahir Rahmanir Raheem</p>
            
            <div className="bg-gradient-to-r from-emerald-100 to-blue-100 p-4 rounded-xl border border-emerald-300">
              <p className="text-sm text-emerald-700 font-medium leading-relaxed">
                <strong>الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</strong><br />
                Marka ugu horeysa, waxaan <strong>mahad iyo ammaan</strong> u celinayaa 
                <strong> Allaaha Subxaanahu wa Ta'aala</strong> oo ii sahlay in aan dhiso 
                applicationkan mobile-ka ah ee ku saabsan diinta Islaamka, dhaqanka 
                Soomaaliyeed iyo taariikhda qaranka.
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-lg text-emerald-600 font-arabic">وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ</p>
              <p className="text-sm text-emerald-500">"Guushaygiina kama iman Allaaha mooyane"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Developer Profile */}
      <Card className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
        <div className={"absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"20\" height=\"20\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cpattern id=\"grid\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"%3E%3Cpath d=\"M 20 0 L 0 0 0 20\" fill=\"none\" stroke=\"%23ffffff\" stroke-width=\"0.5\" opacity=\"0.1\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"100%25\" height=\"100%25\" fill=\"url(%23grid)\" /%3E%3C/svg%3E')] opacity-20"}></div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <img 
                src="https://cdn.builder.io/api/v1/image/assets%2Fb3000ab50480437e9344166052225dcd%2F77cf588811a744e99fd5d6fbfe5b4654?format=webp&width=800"
                alt="Abdirahman Afrah Hassan"
                className="w-20 h-20 rounded-2xl object-cover border-4 border-gradient shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-3 border-white flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Abdirahman Afrah Hassan
              </h3>
              <p className="text-purple-200 font-medium">Senior Mobile App Developer</p>
              <p className="text-sm text-blue-300">Sameeyaha Soomaaliya App</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-300">Creator & Lead Developer</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {developerStats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
              <Code className="w-4 h-4" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-200 text-xs rounded-full border border-blue-400/30 backdrop-blur-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Guulo iyo Tirakoob
          </CardTitle>
          <CardDescription>Waxqabadka guud ee isticmaalka app-ka</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div key={index} className={`bg-gradient-to-br ${achievement.color} p-4 rounded-xl text-white text-center shadow-lg`}>
                <div className="text-2xl mb-2">{achievement.icon}</div>
                <div className="text-2xl font-bold">{achievement.value}</div>
                <div className="text-xs opacity-90">{achievement.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            Hawlaha Dhowaan
          </CardTitle>
          <CardDescription>Dhaqdhaqaaqyada ugu dambeeyay</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-accent/50 transition-all duration-200 hover:scale-[1.02]">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.type === 'development' ? 'bg-blue-100 text-blue-600' :
                activity.type === 'spiritual' ? 'bg-emerald-100 text-emerald-600' :
                'bg-amber-100 text-amber-600'
              }`}>
                <span className="text-lg">{activity.icon}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${
                activity.type === 'development' ? 'bg-blue-500' :
                activity.type === 'spiritual' ? 'bg-emerald-500' :
                'bg-amber-500'
              }`}></div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Vision & Mission */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-indigo-700">
            <Sparkles className="w-5 h-5" />
            Riyada iyo Hadafka
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-semibold text-indigo-700">🎯 Hadafka (Vision):</h4>
            <p className="text-sm text-indigo-600 leading-relaxed">
              In aan dhiso app-ka ugu fiican ee loogu talagalay bulshada Soomaaliyeed 
              si ay ugu helaan macluumaad saxda ah oo ku saabsan diinta Islaamka, 
              dhaqanka iyo taariikhda qaranka ee technology casriga ah.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-indigo-700">🚀 Qorsheynta (Mission):</h4>
            <p className="text-sm text-indigo-600 leading-relaxed">
              Isku darista technology-ga horumarsan iyo dhaxalka Soomaaliyeed 
              si aan u dhisno platform ay dadkeenna ku fahmaan, ku raaxeystaan 
              oo ay wax ka bartaan diintooda, dhaqankooda iyo taariikhda qaranka.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Settings & Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-gray-600" />
            Dejinta App-ka
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-3">
            <Button variant="outline" className="justify-start h-auto p-4 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🔔</span>
                </div>
                <div className="text-left">
                  <div className="font-medium">Tanbihyada Salaadda</div>
                  <div className="text-xs text-muted-foreground">Dejiso ogeysiisyada waqtiga salaadda</div>
                </div>
              </div>
            </Button>
            
            <Button variant="outline" className="justify-start h-auto p-4 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🌙</span>
                </div>
                <div className="text-left">
                  <div className="font-medium">Dark/Light Mode</div>
                  <div className="text-xs text-muted-foreground">Beddel muuqaalka app-ka</div>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🔄</span>
                </div>
                <div className="text-left">
                  <div className="font-medium">Sync Data</div>
                  <div className="text-xs text-muted-foreground">La wadaag xaaladdaada devices kale</div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer with Islamic Blessing */}
      <div className="text-center space-y-3">
        <div className="p-6 bg-gradient-to-r from-emerald-50 via-blue-50 to-purple-50 rounded-2xl border border-emerald-200">
          <div className="space-y-2">
            <p className="text-xl font-bold text-emerald-700">بَارَكَ اللَّهُ فِيكُمْ</p>
            <p className="text-emerald-600 font-medium">Allaah ha idin barakeeyo</p>
            <p className="text-sm text-emerald-500 italic">
              "Waxaan rajaynaynaa in applicationkani uu faa'iido u noqdo dadka Soomaaliyeed"
            </p>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground space-y-1">
          <p>© 2024 Soomaaliya App - Abdirahman Afrah Hassan</p>
          <p>Version 2.0 - Built with ❤️ for the Somali Community</p>
        </div>
      </div>
    </div>
  );
};

// Crown component for the creator badge
const Crown = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 6L13.13 8.09L15.5 7.5L14.5 9.5L17 10L14.5 10.5L15.5 12.5L13.13 11.91L12 14L10.87 11.91L8.5 12.5L9.5 10.5L7 10L9.5 9.5L8.5 7.5L10.87 8.09L12 6Z"/>
  </svg>
);

export default Profile;
