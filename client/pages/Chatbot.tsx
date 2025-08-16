import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send, Bot, User, Sparkles } from 'lucide-react';
import { chatbotService } from '@/services/chatbotService';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: 'السلام عليكم ورحمة الله وبركاته! 🌟\n\nAna waa chatbot-ka Soomaaliya App - meesha keliya ee aad wax walba ka weydiisan karto!\n\nWaxaan kaa jawaabi karaa **SU\'AAL WALBA** oo ku saabsan:\n\n📿 **DIINTA ISLAAMKA** - Salaado, Qur\'aan, ducooyin, fiqhi, taariikh Islamic\n🏺 **DHAQANKA SOOMAALIYEED** - Gabayo, aroosyo, cunto, heeso, caadooyin\n📚 **TAARIIKHDA SOOMAALIDA** - Halyeeyada, boqorooyin, dagaallo, gobolal\n\n💡 **Tusaale**: "Waa maxay salaadda?", "Yaa ahaa Sayidka?", "Sidee loo qabaa aroos?"\n\nMaxaad doonaysaa inaad ogaatid? Su\'aalkaaga ii qor!'
    }
  ]);
  const [input, setInput] = useState('');

  const quickQuestions = [
    { category: 'Diinta', question: 'Waqtiga salaadda maanta?', icon: '🕌' },
    { category: 'Diinta', question: 'Waa maxay salaadda Duhur?', icon: '🤲' },
    { category: 'Diinta', question: 'Sidee loo akhriyaa Qur\'aan?', icon: '📖' },
    { category: 'Dhaqanka', question: 'Yaa ahaa Hadrawi?', icon: '📜' },
    { category: 'Dhaqanka', question: 'Waa maxay gabayga?', icon: '🎭' },
    { category: 'Dhaqanka', question: 'Sidee loo qabaa aroos Soomaali ah?', icon: '💒' },
    { category: 'Taariikhda', question: 'Yaa ahaa Sayidka?', icon: '👑' },
    { category: 'Taariikhda', question: 'Sharax Dagaalkii Ogaadeen', icon: '⚔️' },
    { category: 'Taariikhda', question: 'Shan Soomaali maxay yihiin?', icon: '🗺️' },
    { category: 'Guud', question: 'Maxaa ka mid ah gabayaayaasha caanka ah?', icon: '🌟' }
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    const newMessages = [
      ...messages,
      { type: 'user', content: userMessage },
      { type: 'bot', content: 'Waxaan ku shaqeynayaa jawaabta... 🤔' }
    ];

    setMessages(newMessages);
    setInput('');

    try {
      // Get intelligent response from chatbot service
      const response = await chatbotService.getResponse(userMessage);

      setTimeout(() => {
        setMessages(prev => [
          ...prev.slice(0, -1),
          {
            type: 'bot',
            content: response.message
          }
        ]);
      }, 1000);
    } catch (error) {
      setTimeout(() => {
        setMessages(prev => [
          ...prev.slice(0, -1),
          {
            type: 'bot',
            content: 'Waan ka xunahay, khalad ayaa dhacay. Fadlan isku day mar kale.'
          }
        ]);
      }, 1000);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="container max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">🤖 Chatbot Soomaaliya</h1>
        <p className="text-sm text-muted-foreground">Weydiiso <strong>SU'AAL WALBA</strong> oo kusabsan diinta, dhaqanka, taariikhda</p>
        <p className="text-xs text-purple-600 mt-1">Meesha keliya ee wax walba laga weydiisan karo!</p>
      </div>

      {/* Chat Messages */}
      <Card className="h-96 flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Bot className="w-5 h-5" />
            Wada hadal
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-start gap-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-purple-100 text-purple-600'
                  }`}>
                    {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Input Area */}
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Su'aalkaaga qor..."
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1"
            />
            <Button onClick={handleSend} size="sm" className="bg-purple-600 hover:bg-purple-700">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Questions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            Su'aalo deg deg ah
          </CardTitle>
          <CardDescription>Guje mid ka mid ah su'aalahan si aad u bilaabiso</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-2">
            {quickQuestions.map((q, index) => (
              <Button
                key={index}
                variant="outline"
                className="justify-start text-left h-auto p-3 hover:bg-purple-50"
                onClick={() => handleQuickQuestion(q.question)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{q.icon}</span>
                  <div>
                    <p className="text-sm font-medium">{q.question}</p>
                    <p className="text-xs text-muted-foreground">{q.category}</p>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
        <CardContent className="p-4">
          <h3 className="font-semibold text-purple-700 mb-3 text-center">🌟 Aqoon Ballaadhan - Su'aal walba weydiiso!</h3>
          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="bg-white/50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">📿</span>
                <span className="font-semibold text-emerald-700">DIINTA ISLAAMKA</span>
              </div>
              <p className="text-xs text-emerald-600">Salaado, Qur'aan, ducooyin, fiqhi, Rasuulka, khulafada, tawhiid, caabudaha</p>
            </div>

            <div className="bg-white/50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🏺</span>
                <span className="font-semibold text-amber-700">DHAQANKA SOOMAALIYEED</span>
              </div>
              <p className="text-xs text-amber-600">Gabayo, gabayaayaal, aroosyo, cunto, heeso, ciyaaro, caadooyin, suugaan</p>
            </div>

            <div className="bg-white/50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">📚</span>
                <span className="font-semibold text-blue-700">TAARIIKHDA SOOMAALIDA</span>
              </div>
              <p className="text-xs text-blue-600">Halyeeyo, boqorooyin, dagaallo, gumeyssi, xornimo, gobollo, qabiillo</p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border border-purple-200">
            <p className="text-center text-sm font-semibold text-purple-700">
              💡 Tusaale: "Waa maxay...?", "Yaa ahaa...?", "Sidee loo...?", "Sharax..."
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Chatbot;
