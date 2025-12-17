import { Image, FileText, Send, MoreHorizontal } from 'lucide-react';

interface GridMenuProps {
  onItemClick?: (id: number) => void;
}

export const GridMenu = ({ onItemClick }: GridMenuProps) => {
  const menuItems = [
    { id: 1, label: '宣传图像创作', icon: Image, color: 'bg-orange-100 text-orange-600' },
    { id: 2, label: '爆款文案生成', icon: FileText, color: 'bg-blue-100 text-blue-600' },
    { id: 3, label: '一分钟作品发布', icon: Send, color: 'bg-green-100 text-green-600' },
    { id: 4, label: '更多功能', icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 px-4">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onItemClick?.(item.id)}
          className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 active:scale-95 transition-transform"
        >
          <div className={`p-3 rounded-full mb-3 ${item.color}`}>
            <item.icon className="w-6 h-6" />
          </div>
          <span className="text-sm font-medium text-gray-700">{item.label}</span>
        </button>
      ))}
    </div>
  );
};
