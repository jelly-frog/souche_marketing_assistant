import { Sparkles, ChevronLeft } from 'lucide-react';

interface HeaderProps {
  className?: string;
  theme?: 'light' | 'dark';
}

export const Header = ({ className = '', theme = 'light' }: HeaderProps) => {
  const textColor = theme === 'light' ? 'text-gray-800' : 'text-white';
  const iconColor = theme === 'light' ? 'text-primary' : 'text-white';
  const buttonColor = theme === 'light' ? 'text-gray-600 hover:text-gray-900' : 'text-white/80 hover:text-white';

  return (
    <header className={`relative flex items-center justify-center h-14 px-4 z-20 ${className}`}>
      <button className={`absolute left-4 p-1 transition-colors ${buttonColor}`}>
        <ChevronLeft className="w-6 h-6" />
      </button>
      <div className="flex items-center gap-2">
        {theme === 'light' && <Sparkles className={`w-5 h-5 ${iconColor}`} />}
        <h1 className={`text-lg font-bold ${textColor}`}>营销助理</h1>
        {theme === 'light' && <Sparkles className={`w-5 h-5 ${iconColor}`} />}
      </div>
    </header>
  );
};
