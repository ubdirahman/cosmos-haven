import { Link, useLocation } from 'react-router-dom';
import { Book, Heart, History, MessageCircle, User, Building } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { icon: Building, label: 'Diinta', path: '/religion', color: 'text-emerald-600' },
    { icon: Heart, label: 'Dhaqanka', path: '/culture', color: 'text-amber-600' },
    { icon: History, label: 'Taariikhda', path: '/history', color: 'text-blue-600' },
    { icon: MessageCircle, label: 'Chatbot', path: '/chatbot', color: 'text-purple-600' },
    { icon: User, label: 'Profile', path: '/profile', color: 'text-red-600' },
    { icon: Book, label: 'About', path: '/about', color: 'text-gray-600' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-t border-border shadow-lg">
      <div className="container max-w-md mx-auto px-4">
        <div className="flex items-center justify-between py-2">
          {navItems.map(({ icon: Icon, label, path, color }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={cn(
                  "flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}
              >
                <Icon className={cn(
                  "w-5 h-5",
                  isActive ? "text-primary" : color
                )} />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
