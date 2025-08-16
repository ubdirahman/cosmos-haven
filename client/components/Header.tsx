import { Moon, Sun, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg">
      <div className="container max-w-md mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="text-center flex-1">
            <h1 className="text-2xl font-bold text-white">📿 Soomaaliya App</h1>
            <p className="text-sm text-white/90 mt-1">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
            <p className="text-xs text-white/80">Bismillahir Rahmanir Raheem</p>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Raadi... (Qur'aan, Dhaqan, Taariikh)"
            className="pl-10 bg-white/10 border-white/20 placeholder:text-white/70 text-white"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
