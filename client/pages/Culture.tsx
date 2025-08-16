import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart, Music, BookOpen, Users, Play, Eye, Search, ArrowRight } from 'lucide-react';
import { poetryTypes, famousPoets, culturalPractices, traditionalStories } from '@/data/culture';

const Culture = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { name: 'Suugaan', count: poetryTypes.length, icon: '📜' },
    { name: 'Gabayaayaal', count: famousPoets.length, icon: '👨‍🎨' },
    { name: 'Dhaqan', count: culturalPractices.length, icon: '🎭' },
    { name: 'Sheekooyin', count: traditionalStories.length, icon: '📚' }
  ];

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Dhaqanka Soomaaliyeed</h1>
        <p className="text-sm text-muted-foreground">Suugaanta, Dhaqanka iyo Hidaha Qaranka</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Raadi dhaqanka Soomaalida..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 gap-3">
        {categories.map((category, index) => (
          <Card key={index} className="hover:shadow-md transition-all duration-200 cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className="text-2xl mb-2">{category.icon}</div>
              <h4 className="font-medium text-foreground">{category.name}</h4>
              <p className="text-xs text-muted-foreground">{category.count} mowduuc</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Poetry Types */}
      <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-amber-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-700">
            <BookOpen className="w-5 h-5" />
            Noocyada Suugaanta
          </CardTitle>
          <CardDescription>Gabayada iyo suugaanta Soomaaliyeed</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {poetryTypes.map((type, index) => (
              <Card key={index} className="border border-amber-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{type.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-1">{type.name}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{type.description}</p>
                      <div className="space-y-1">
                        {type.characteristics.slice(0, 2).map((char, i) => (
                          <p key={i} className="text-xs text-amber-700">• {char}</p>
                        ))}
                      </div>
                      <Button variant="outline" size="sm" className="mt-2">
                        <ArrowRight className="w-3 h-3 mr-1" />
                        Wax badan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Famous Poets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-600" />
            Gabayaayaasha Caanka ah
          </CardTitle>
          <CardDescription>Suugaan-yahanada muhiimka ah ee taariikhda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {famousPoets.map((poet, index) => (
            <Card key={index} className="border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{poet.name}</h4>
                    <p className="text-sm text-muted-foreground">{poet.period} - {poet.region}</p>
                    <div className="mt-2 space-y-1">
                      {poet.specialties.map((specialty, i) => (
                        <span key={i} className="inline-block bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded mr-1">
                          {specialty}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{poet.biography.slice(0, 100)}...</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Cultural Practices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Dhaqamada Soomaaliyeed
          </CardTitle>
          <CardDescription>Caadooyinka iyo dhaqanka asalka ah</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {culturalPractices.map((practice, index) => (
            <Card key={index} className="border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{practice.name}</h4>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {practice.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{practice.description}</p>
                  <p className="text-xs text-amber-600">{practice.significance}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-muted-foreground">
                      {practice.regions.length} gobol
                    </span>
                    <Button size="sm" variant="outline">
                      <ArrowRight className="w-3 h-3 mr-1" />
                      Faahfaahin
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Traditional Stories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            Sheekooyin Dhaqameed
          </CardTitle>
          <CardDescription>Xusuusinta iyo barashada dhaxalka</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {traditionalStories.map((story, index) => (
            <Card key={index} className="border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{story.title}</h4>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {story.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{story.summary}</p>
                  <div className="bg-green-50 p-2 rounded border border-green-200">
                    <p className="text-xs text-green-700 font-medium">Tacliil: {story.moralLesson}</p>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-muted-foreground">{story.region}</span>
                    <Button size="sm" variant="outline">
                      <Play className="w-3 h-3 mr-1" />
                      Dhageyso
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Culture;
