import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Code, Book, Phone, Mail, Github, Linkedin } from 'lucide-react';

const About = () => {
  const features = [
    { icon: '📿', title: 'Diinta Islaamka', description: '114 Suuradood, Waqtiga Salaadda, Ducooyin' },
    { icon: '🏺', title: 'Dhaqanka Soomaaliyeed', description: 'Gabayo, Sheekooyin, Caadooyin dhaqameed' },
    { icon: '📚', title: 'Taariikhda Soomaalida', description: 'Halyeeyada, Boqorooyin, Khariiradda 5 Soomaaliyeed' },
    { icon: '🤖', title: 'Chatbot', description: 'Su\'aalo kusabsan diinta, dhaqanka, taariikhda' }
  ];

  const technologies = [
    'React & TypeScript', 'Vite', 'TailwindCSS', 'Node.js', 'Express'
  ];

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded-full flex items-center justify-center mx-auto">
          <Book className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Ku saabsan App-ka</h1>
        <p className="text-sm text-muted-foreground">Macluumaad ku saabsan Soomaaliya App</p>
      </div>

      {/* Islamic Acknowledgment */}
      <Card className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200">
        <CardContent className="p-6 text-center">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-emerald-700">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</h2>
            <p className="text-emerald-600 font-semibold">Bismillahir Rahmanir Raheem</p>
            <p className="text-sm text-emerald-700">
              Marka ugu horeysa, waxaan mahad u celinayaa <strong>Allaaha Subxaanahu wa Ta'aala</strong> 
              oo ii sahlay in aan dhiso app-kan mobile-ka ah ee ku saabsan 
              diinta Islaamka, dhaqanka Soomaaliyeed iyo taariikhda qaranka.
            </p>
            <div className="mt-4 p-3 bg-white/50 rounded-lg">
              <p className="text-sm text-emerald-600 italic">
                "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ"
              </p>
              <p className="text-xs text-emerald-500 mt-1">
                "Guushaygiina kama iman Allaaha mooyane, isaga ayaan ku tiirsanahay, isagana ayaan u soo noqdaa"
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Developer Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5 text-blue-600" />
            Sameeyaha App-ka
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-white font-bold">AH</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Abdirahman Afrah Hassan</h3>
              <p className="text-sm text-muted-foreground">Mobile App Developer</p>
              <p className="text-sm text-blue-600 font-medium">Sameeyaha Soomaaliya App</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-muted-foreground text-center">
              Waxaan ahay software developer ah oo jecel horumarka technology-ga 
              si loo adeegsado bulshada Soomaaliyeed. App-kani wuxuu yahay dedaal 
              aan ku doonayo in aan isku duwo diinta, dhaqanka iyo taariikhda qaranka.
            </p>

            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Xirfadaha Technology:</h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* App Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Sifooyinka App-ka
          </CardTitle>
          <CardDescription>Waxaan ku daraan app-kan</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                <span className="text-2xl">{feature.icon}</span>
                <div>
                  <h4 className="font-medium text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Vision & Mission */}
      <Card>
        <CardHeader>
          <CardTitle>Hadafka App-ka</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">Ujeedka (Vision):</h4>
            <p className="text-sm text-muted-foreground">
              In aan noqdo app-ka ugu muhiimsan ee loogu talagalay bulshada Soomaaliyeed 
              si ay ugu helaan macluumaad saxda ah oo ku saabsan diinta Islaamka, 
              dhaqanka iyo taariikhda qaranka.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Qorsheynta (Mission):</h4>
            <p className="text-sm text-muted-foreground">
              In aan isku darsanno technology casriga ah iyo dhaxalka Soomaaliyeed 
              si aan u dhisno platform ay dadkeenna ku fahmaan oo ku raaxeystaan 
              diintooda, dhaqankooda iyo taariikhda qaranka.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <Mail className="w-5 h-5" />
            La xidhiidh
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-blue-600">
            Haddii aad qabto talooyin, su'aalo ama aad rabto in aad kaalmeeyso 
            horumarinta app-kan, fadlan la xidhiidh:
          </p>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Mail className="w-4 h-4 mr-2" />
              Email: contact@soomaaliyaapp.com
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Phone className="w-4 h-4 mr-2" />
              Whatsapp: +252 XX XXX XXXX
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-xs text-muted-foreground space-y-1">
        <p>© 2024 Soomaaliya App - Abdirahman Afrah Hassan</p>
        <p>Version 1.0 - Mobile Optimized</p>
        <p className="text-emerald-600 font-medium">جَزَاكَ اللهُ خَيْرًا</p>
      </div>
    </div>
  );
};

export default About;
