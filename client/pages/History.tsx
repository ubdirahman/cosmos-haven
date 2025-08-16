import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { History, Crown, MapPin, Users, BookOpen, Flag, Search, Calendar, ArrowRight } from 'lucide-react';
import { historicalPeriods, historicalFigures, somaliaRegions, historicalEvents } from '@/data/history';

const HistoryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);

  const timelineStats = [
    { label: 'Sanado Taariikh', value: '1000+', icon: '📅' },
    { label: 'Halyeeyaal', value: historicalFigures.length.toString(), icon: '👑' },
    { label: 'Dhacdooyin', value: historicalEvents.length.toString(), icon: '⚔️' },
    { label: 'Gobolal', value: somaliaRegions.length.toString(), icon: '🗺️' }
  ];

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
          <History className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Taariikhda Soomaalida</h1>
        <p className="text-sm text-muted-foreground">Guud ahaan taariikhda iyo dhaxalka Soomaaliyeed</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Raadi taariikhda Soomaalida..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Timeline Stats */}
      <div className="grid grid-cols-2 gap-3">
        {timelineStats.map((stat, index) => (
          <Card key={index} className="text-center p-3">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-lg font-bold text-blue-600">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Map of Somalia */}
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <MapPin className="w-5 h-5" />
            Khariiradda Soomaaliyeed - 5 Geeska
          </CardTitle>
          <CardDescription>Shan meelood ee Soomaalidu ku nool yihiin</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {somaliaRegions.map((region, index) => (
            <Card key={index} className="border border-blue-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{region.flag}</span>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{region.name}</h4>
                    <p className="text-sm text-muted-foreground">{region.currentCountry}</p>
                    <div className="mt-2 space-y-1 text-xs text-blue-600">
                      <div>📍 Caasimada: {region.capital}</div>
                      <div>👥 Dadka: {region.population}</div>
                      <div>📐 Baaxadda: {region.area}</div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{region.history.slice(0, 80)}...</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Historical Periods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            Xilliyadii Taariikhiga ah
          </CardTitle>
          <CardDescription>Qaybinta taariikhda Soomaalida</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {historicalPeriods.map((period, index) => (
            <Card key={index} className="border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{period.name}</h4>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                      {period.startYear}-{period.endYear}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{period.description}</p>
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-foreground">Dhacdooyin muhiim ah:</div>
                    {period.keyEvents.slice(0, 2).map((event, i) => (
                      <p key={i} className="text-xs text-blue-600">• {event}</p>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <ArrowRight className="w-3 h-3 mr-1" />
                    Faahfaahin
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Historical Figures */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-600" />
            Halyeeyada Taariikhda
          </CardTitle>
          <CardDescription>Shakhsiyaadka muhiimka ah ee taariikhiga</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {historicalFigures.map((figure, index) => (
            <Card key={index} className="border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{figure.name}</h4>
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                      {figure.title}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{figure.period} - {figure.region}</p>
                  <p className="text-sm text-amber-600 font-medium">{figure.role}</p>
                  <p className="text-xs text-muted-foreground">{figure.biography.slice(0, 120)}...</p>
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-foreground">Waxqabadyo:</div>
                    {figure.achievements.slice(0, 2).map((achievement, i) => (
                      <p key={i} className="text-xs text-green-600">• {achievement}</p>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <BookOpen className="w-3 h-3 mr-1" />
                    Akhris dhameystiran
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Historical Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flag className="w-5 h-5 text-red-600" />
            Dhacdooyinka Taariikhiga ah
          </CardTitle>
          <CardDescription>Dhacdooyinka ugu muhiimsan taariikhda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {historicalEvents.map((event, index) => (
            <Card key={index} className="border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{event.name}</h4>
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                      {event.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>📅 {event.date}</span>
                    <span>📍 {event.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                  <div className="bg-blue-50 p-2 rounded border border-blue-200">
                    <p className="text-xs text-blue-700 font-medium">Natiijo: {event.outcome}</p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <ArrowRight className="w-3 h-3 mr-1" />
                    Tafaasiil dheeraad ah
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default HistoryPage;
