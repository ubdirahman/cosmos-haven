import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building, Heart, History, MessageCircle, Clock, BookOpen, Star, Users } from 'lucide-react';

const Index = () => {
  const mainSections = [
    {
      icon: Building,
      title: 'Diinta Islaamka',
      description: 'Qur\'aanka Kariimka, Waqtiga Salaadda, Ducooyin',
      path: '/religion',
      gradient: 'from-emerald-500 to-emerald-600',
      iconColor: 'text-emerald-100'
    },
    {
      icon: Heart,
      title: 'Dhaqanka Soomaaliyeed',
      description: 'Gabayo, Sheekooyin, Dhaqanka guud',
      path: '/culture',
      gradient: 'from-amber-500 to-amber-600',
      iconColor: 'text-amber-100'
    },
    {
      icon: History,
      title: 'Taariikhda Soomaalida',
      description: 'Boqorooyin, Gumeysayaal, Halyeeyada qaranka',
      path: '/history',
      gradient: 'from-blue-500 to-blue-600',
      iconColor: 'text-blue-100'
    },
    {
      icon: MessageCircle,
      title: 'Chatbot',
      description: 'Weydiimo kusabsan diinta, dhaqanka, taariikhda',
      path: '/chatbot',
      gradient: 'from-purple-500 to-purple-600',
      iconColor: 'text-purple-100'
    }
  ];

  const quickActions = [
    { icon: Clock, label: 'Waqtiga Salaadda', path: '/religion' },
    { icon: BookOpen, label: 'Qur\'aan', path: '/quran-reader' },
    { icon: Star, label: 'Gabayo', path: '/culture' },
    { icon: Users, label: 'Taariikhda', path: '/history' }
  ];

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="text-center space-y-3">
        <div className="mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Building className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Ahlan wa Sahlan</h1>
          <h2 className="text-xl font-semibold text-primary">Soo dhawoow Soomaaliya App</h2>
          <p className="text-sm text-muted-foreground mt-2">
            App-ka Soomaaliyeed ee ku saabsan Diinta, Dhaqanka iyo Taariikhda
          </p>
        </div>

        {/* Islamic Quote */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/20 border-primary/20">
          <CardContent className="p-4 text-center">
            <p className="text-lg font-bold text-primary mb-2">وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ</p>
            <p className="text-sm text-muted-foreground">
              "Jinniga iyo Aadamaha ma aan u abuurin wax kale oo aan ahayn inay i caabudo"
            </p>
            <p className="text-xs text-muted-foreground mt-1">Suuratul Dhaariyaat: 56</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Sections */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Qaybaha Muhiimka ah</h3>
        <div className="grid grid-cols-1 gap-4">
          {mainSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Link key={index} to={section.path}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-border/50">
                  <CardContent className="p-0">
                    <div className={`bg-gradient-to-r ${section.gradient} p-4 rounded-t-lg`}>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <Icon className={`w-6 h-6 ${section.iconColor}`} />
                        </div>
                        <div className="text-white">
                          <h4 className="font-semibold text-lg">{section.title}</h4>
                          <p className="text-sm text-white/90">{section.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        Fur qaybtan →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Daqiiqad gudahood</h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} to={action.path}>
                <Card className="hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
                  <CardContent className="p-4 text-center">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">{action.label}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Daily Reminder */}
      <Card className="bg-gradient-to-r from-secondary/50 to-accent/50 border-secondary">
        <CardHeader className="pb-3">
          <CardTitle className="text-center text-primary">Xusuus Maalin walba</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground mb-3">
            "Subḥāna 'llāhi, wa-l-ḥamdu li-llāhi, wa lā ilāha illā 'llāhu, wa-llāhu akbaru"
          </p>
          <p className="text-xs text-muted-foreground">
            Dheh Subxaanallahi, Alxamdu lillaahi, Laa ilaaha illa Allah, Allaahu akbar
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
