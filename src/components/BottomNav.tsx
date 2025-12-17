import { PenTool, Layout, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  const getButtonClass = (tabName: string) => 
    `flex flex-col items-center gap-1 ${activeTab === tabName ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around pb-safe z-50">
      <button 
        className={getButtonClass('create')}
        onClick={() => onTabChange('create')}
      >
        <PenTool className="w-6 h-6" />
        <span className="text-xs">创作</span>
      </button>
      <button 
        className={getButtonClass('template')}
        onClick={() => onTabChange('template')}
      >
        <Layout className="w-6 h-6" />
        <span className="text-xs">模板</span>
      </button>
      <button 
        className={getButtonClass('mine')}
        onClick={() => onTabChange('mine')}
      >
        <User className="w-6 h-6" />
        <span className="text-xs">我的</span>
      </button>
    </div>
  );
};
