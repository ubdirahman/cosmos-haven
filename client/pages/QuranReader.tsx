import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Play, Pause, BookOpen, Search, Heart, Volume2, RotateCcw } from 'lucide-react';
import { quranSurahs, type Surah } from '@/data/quran';
import AudioPlayer from '@/components/AudioPlayer';

const QuranReader = () => {
  const { surahNumber } = useParams();
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSurahs, setFilteredSurahs] = useState(quranSurahs);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    if (surahNumber) {
      const surah = quranSurahs.find(s => s.number === parseInt(surahNumber));
      setSelectedSurah(surah || null);
    }
  }, [surahNumber]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = quranSurahs.filter(surah => 
        surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        surah.arabicName.includes(searchQuery) ||
        surah.meaning.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSurahs(filtered);
    } else {
      setFilteredSurahs(quranSurahs);
    }
  }, [searchQuery]);

  const playAudio = (surah: Surah) => {
    if (currentAudio) {
      currentAudio.pause();
    }

    if (surah.audioUrl) {
      // Note: In a real app, you would have actual audio files
      // For demo purposes, we'll simulate audio playback
      setIsPlaying(true);
      setTimeout(() => {
        setIsPlaying(false);
      }, 3000); // Simulate 3 seconds of audio
    }
  };

  const toggleFavorite = (surahNumber: number) => {
    setFavorites(prev => 
      prev.includes(surahNumber) 
        ? prev.filter(n => n !== surahNumber)
        : [...prev, surahNumber]
    );
  };

  const getJuzInfo = (surahNumber: number) => {
    // Simplified Juz mapping
    if (surahNumber === 1) return "Juz 1";
    if (surahNumber <= 2) return "Juz 1-3";
    if (surahNumber <= 4) return "Juz 4-6";
    if (surahNumber <= 7) return "Juz 7-9";
    if (surahNumber <= 12) return "Juz 10-15";
    if (surahNumber <= 18) return "Juz 16-20";
    if (surahNumber <= 25) return "Juz 21-25";
    if (surahNumber <= 36) return "Juz 26-30";
    return `Juz ${Math.ceil(surahNumber / 4)}`;
  };

  if (selectedSurah) {
    return (
      <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link to="/quran-reader">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">{selectedSurah.name}</h1>
            <p className="text-sm text-muted-foreground">{selectedSurah.arabicName}</p>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => toggleFavorite(selectedSurah.number)}
          >
            <Heart className={`w-4 h-4 ${favorites.includes(selectedSurah.number) ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </div>

        {/* Surah Info */}
        <Card className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-emerald-700">{selectedSurah.arabicName}</CardTitle>
                <CardDescription>{selectedSurah.meaning} - {selectedSurah.verses} aayado</CardDescription>
              </div>
              <div className="text-center">
                <div className="text-xs text-emerald-600 font-medium">{getJuzInfo(selectedSurah.number)}</div>
                <div className="text-xs text-emerald-500">{selectedSurah.revelation}</div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {selectedSurah.audioUrl && (
              <AudioPlayer
                audioUrl={selectedSurah.audioUrl}
                title={`${selectedSurah.name} - ${selectedSurah.arabicName}`}
                isPlaying={isPlaying}
                onPlayPause={() => {
                  setIsPlaying(!isPlaying);
                  if (currentAudio && isPlaying) {
                    currentAudio.pause();
                  }
                }}
              />
            )}
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-700 mb-2">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
              <p className="text-sm text-emerald-600">Bismillahir Rahmanir Raheem</p>
            </div>
          </CardContent>
        </Card>

        {/* Verses */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Aayooyinka</h3>
          
          {selectedSurah.verses_data ? (
            <div className="space-y-6">
              {selectedSurah.verses_data.map((verse, index) => (
                <Card key={index} className="border-l-4 border-l-emerald-500">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      {/* Verse Number */}
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-sm font-bold">
                          {verse.number}
                        </div>
                        <div className="text-xs text-muted-foreground">Aayad {verse.number}</div>
                      </div>
                      
                      {/* Arabic Text */}
                      <div className="text-right">
                        <p className="text-2xl leading-loose text-foreground font-arabic mb-2">
                          {verse.arabic}
                        </p>
                      </div>
                      
                      {/* Transliteration */}
                      <div className="bg-accent/30 p-3 rounded-lg">
                        <p className="text-sm italic text-muted-foreground">
                          {verse.transliteration}
                        </p>
                      </div>
                      
                      {/* Somali Translation */}
                      <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                        <p className="text-sm text-emerald-700 font-medium">
                          {verse.somali}
                        </p>
                      </div>
                      
                      {/* Verse Actions */}
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Play className="w-3 h-3 mr-1" />
                          Dhageyso
                        </Button>
                        <Button variant="outline" size="sm">
                          <Heart className="w-3 h-3 mr-1" />
                          Kaydso
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  Aayooyinka suuraddan weli lama gelin. Waxaan ka shaqeynayaa in aan dhameystiro qoraalka.
                </p>
                <Button variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Isku day mar kale
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          {selectedSurah.number > 1 && (
            <Link to={`/quran-reader/${selectedSurah.number - 1}`}>
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Suuradda hore
              </Button>
            </Link>
          )}
          {selectedSurah.number < 114 && (
            <Link to={`/quran-reader/${selectedSurah.number + 1}`}>
              <Button variant="outline" className="ml-auto">
                Suuradda dambe
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Qur'aanka Kariimka</h1>
        <p className="text-sm text-muted-foreground">114 Suuradood - Akhriso iyo Dhageyso</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input 
          placeholder="Raadi suurad... (magac, tusmada, ama macne)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3">
          <div className="text-2xl font-bold text-emerald-600">114</div>
          <div className="text-xs text-muted-foreground">Suurado</div>
        </Card>
        <Card className="text-center p-3">
          <div className="text-2xl font-bold text-blue-600">6236</div>
          <div className="text-xs text-muted-foreground">Aayado</div>
        </Card>
        <Card className="text-center p-3">
          <div className="text-2xl font-bold text-purple-600">30</div>
          <div className="text-xs text-muted-foreground">Juz</div>
        </Card>
      </div>

      {/* Surahs List */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">
          Dhammaan Suuradaha ({filteredSurahs.length})
        </h3>
        
        <div className="space-y-2">
          {filteredSurahs.map((surah) => (
            <Link key={surah.number} to={`/quran-reader/${surah.number}`}>
              <Card className="hover:shadow-md transition-all duration-200 hover:scale-[1.01]">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center font-bold">
                      {surah.number}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-foreground">{surah.name}</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(surah.number);
                          }}
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(surah.number) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                        </Button>
                      </div>
                      <div className="text-right mb-2">
                        <p className="text-lg text-emerald-700 font-arabic">{surah.arabicName}</p>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{surah.meaning}</span>
                        <div className="flex gap-2">
                          <span>{surah.verses} aayado</span>
                          <span>•</span>
                          <span>{surah.revelation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {filteredSurahs.length === 0 && (
        <Card>
          <CardContent className="p-6 text-center">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Lama helin suurad ku habboon raadinta "{searchQuery}"
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QuranReader;
