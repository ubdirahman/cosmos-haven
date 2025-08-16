import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, BookOpen, Play, Heart, Volume2, Bookmark } from 'lucide-react';

const Religion = () => {
  const prayerTimes = [
    { name: 'Subax', time: '10:42', arabic: 'الفجر' },
    { name: 'Duhur', time: '12:15', arabic: 'الظهر' },
    { name: 'Casar', time: '15:15', arabic: 'العصر' },
    { name: 'Magrib', time: '18:10', arabic: 'المغرب' },
    { name: 'Cishaa', time: '19:15', arabic: 'العشاء' }
  ];

  const popularSurahs = [
    { name: 'Al-Faatiha', arabic: 'الفاتحة', number: 1, verses: 7 },
    { name: 'Al-Baqara', arabic: 'البقرة', number: 2, verses: 286 },
    { name: 'Aali Cimraan', arabic: 'آل عمران', number: 3, verses: 200 },
    { name: 'Yaasiin', arabic: 'يس', number: 36, verses: 83 },
    { name: 'Ar-Rahman', arabic: 'الرحمن', number: 55, verses: 78 },
    { name: 'Al-Mulk', arabic: 'الملك', number: 67, verses: 30 }
  ];

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Diinta Islaamka</h1>
        <p className="text-sm text-muted-foreground">Qur'aanka Kariimka iyo Cilmiga Diinta</p>
      </div>

      {/* Prayer Times */}
      <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-emerald-100">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-emerald-700">
            <Clock className="w-5 h-5" />
            Waqtiga Salaadda - Muqdisho
          </CardTitle>
          <CardDescription>Maanta: {new Date().toLocaleDateString('so-SO')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {prayerTimes.map((prayer, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
              <div className="flex items-center gap-3">
                <div className="text-emerald-600 font-semibold">{prayer.arabic}</div>
                <div className="text-foreground font-medium">{prayer.name}</div>
              </div>
              <div className="text-lg font-bold text-emerald-700">{prayer.time}</div>
            </div>
          ))}
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
            Dejiso Tanbihyo
          </Button>
        </CardContent>
      </Card>

      {/* Quran Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            Qur'aanka Kariimka
          </CardTitle>
          <CardDescription>114 Suuradood - Akhriso iyo dhageyso</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {popularSurahs.map((surah, index) => (
              <Link key={index} to={`/quran-reader/${surah.number}`}>
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">
                        {surah.number}
                      </span>
                      <h4 className="font-medium text-foreground">{surah.name}</h4>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{surah.arabic}</div>
                    <div className="text-xs text-muted-foreground">{surah.verses} aayado</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={(e) => e.preventDefault()}>
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={(e) => e.preventDefault()}>
                      <Bookmark className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <Link to="/quran-reader">
            <Button className="w-full" variant="outline">
              Dhammaan 114 Suuradood
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Islamic Knowledge */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Cilmiga Diinta
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <div className="text-lg">📖</div>
              <span className="text-sm">Xadiisyo</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <div className="text-lg">🤲</div>
              <span className="text-sm">Ducooyin</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <div className="text-lg">📚</div>
              <span className="text-sm">Fiqhi</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <div className="text-lg">🕌</div>
              <span className="text-sm">Aqiidada</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Religion;
