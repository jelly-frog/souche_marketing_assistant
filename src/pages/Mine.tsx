import { Info } from 'lucide-react';

interface MineProps {
  storeName: string;
}

export const Mine = ({ storeName }: MineProps) => {
  return (
    <div className="pb-20 pt-4 px-4 space-y-4">
      <h2 className="text-xl font-bold text-gray-800 px-2">{storeName} - 数据报表</h2>
      
      {/* Chart Section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">数据趋势曲线</h3>
          <span className="text-xs text-gray-400">单位: 数量</span>
        </div>
        
        {/* Simple SVG Chart */}
        <div className="w-full h-32 relative">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
            {/* Gradient Fill */}
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path 
              d="M0,40 Q10,35 20,25 T40,28 T60,15 T80,25 T100,20 V50 H0 Z" 
              fill="url(#chartGradient)" 
            />
            {/* Line */}
            <path 
              d="M0,40 Q10,35 20,25 T40,28 T60,15 T80,25 T100,20" 
              fill="none" 
              stroke="#f97316" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            {/* Points */}
            <circle cx="20" cy="25" r="1.5" fill="white" stroke="#f97316" strokeWidth="1" />
            <circle cx="40" cy="28" r="1.5" fill="white" stroke="#f97316" strokeWidth="1" />
            <circle cx="60" cy="15" r="1.5" fill="white" stroke="#f97316" strokeWidth="1" />
            <circle cx="80" cy="25" r="1.5" fill="white" stroke="#f97316" strokeWidth="1" />
            
            {/* Value Label (Peak) */}
            <g transform="translate(60, 8)">
              <rect x="-8" y="-6" width="16" height="8" rx="2" fill="#f97316" />
              <text x="0" y="0" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">130</text>
              <path d="M-2,2 L0,4 L2,2 Z" fill="#f97316" />
            </g>
          </svg>
          
          {/* X Axis */}
          <div className="flex justify-between text-xs text-gray-300 mt-2">
            <span>08/03</span>
            <span>08/05</span>
            <span>08/07</span>
            <span>08/09</span>
          </div>
        </div>
      </div>

      {/* Insight Box */}
      <div className="bg-orange-50/50 rounded-2xl p-5 border border-orange-100">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <Info className="w-4 h-4 text-orange-500" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">{storeName}在本周的运营中：</p>
            <div className="space-y-1">
              <p className="text-xs text-gray-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                在 <span className="text-orange-600 font-bold">8月6日</span> 获得流量最高
              </p>
              <p className="text-xs text-gray-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                那一天获得了 <span className="text-orange-600 font-bold">130个</span> 互动
              </p>
              <p className="text-xs text-gray-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                超过了 <span className="text-orange-600 font-bold">95%</span> 的同行
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
