import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TabBar } from './components/TabBar';
import { GridMenu } from './components/GridMenu';
import { BottomNav } from './components/BottomNav';
import { Mine } from './pages/Mine';
import { ImageCreation } from './pages/ImageCreation';
import { CopywritingGeneration } from './pages/CopywritingGeneration';
import { TrendingUp, TrendingDown, ArrowUp, ArrowDown, ChevronDown, ChevronRight, BrainCircuit, X, Store } from 'lucide-react';
import { useTypewriter } from './hooks/useTypewriter';

const stores = [
  { 
    id: 1, 
    name: '旗舰店', 
    authorized: 5, 
    stats: { video: 12, view: '12.5w', lead: 324 },
    trend: 'up' as const
  },
  { 
    id: 2, 
    name: '分店A', 
    authorized: 3, 
    stats: { video: 8, view: '5.2w', lead: 108 },
    trend: 'down' as const
  },
];

const ANALYSIS_REASON = `📉 下降原因分析：
• 本周视频更新频率下降 30%，导致曝光量不足
• 热门话题 #新能源汽车 参与度低，错失公域流量
• 互动回复不及时，粉丝粘性有所降低`;

const ANALYSIS_SUGGESTION = `💡 AI 优化建议：
• 建议使用「爆款文案生成」功能，增加发帖频率
• 参与 #周末去哪儿 话题，发布门店探店视频
• 开启自动回复功能，提升线索转化率`;

// Component to render typewriter text
const TypewriterText = ({ text, className = "" }: { text: string, className?: string }) => {
  const { displayedText } = useTypewriter(text, 20);
  return <div className={`whitespace-pre-wrap ${className}`}>{displayedText}</div>;
};

function App() {
  const [activeTab, setActiveTab] = useState('create');
  const [currentStoreId, setCurrentStoreId] = useState(1);
  const [isStoreMenuOpen, setIsStoreMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState<'image' | 'copy' | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const currentStore = stores.find(s => s.id === currentStoreId) || stores[0];
  const avatarUrl = "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businessman%20avatar%2C%20minimalist%20flat%20design%2C%20circle&image_size=square";
  const decorationUrl = "https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20cute%20cartoon%20girl%20holding%20smartphone%2C%20wearing%20colorful%20hoodie%2C%20looking%20happy%2C%20solid%20orange%20background%20removed&image_size=portrait_4_3";

  const handleStoreChange = (id: number) => {
    setCurrentStoreId(id);
    setIsStoreMenuOpen(false);
    setShowAnalysis(false);
  };

  const handleGridMenuClick = (id: number) => {
    if (id === 1) setActiveFeature('image');
    if (id === 2) setActiveFeature('copy');
  };

  if (activeFeature === 'image') {
    return <ImageCreation onBack={() => setActiveFeature(null)} />;
  }

  if (activeFeature === 'copy') {
    return <CopywritingGeneration onBack={() => setActiveFeature(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {activeTab === 'create' && (
        <>
          {/* Hero Section */}
          <div className="relative bg-gradient-to-b from-orange-400 to-orange-50 pb-20 rounded-b-[2.5rem]">
            <Header theme="dark" className="!bg-transparent !shadow-none" />
            
            <div className="px-6 pt-2 relative z-10">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-1">每周营销报告</h2>
                <div className="flex items-center gap-2 text-orange-100 text-sm">
                  <span className="bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm">本周 8月3日-8月9日</span>
                </div>
              </div>
              
              <div className="absolute top-0 right-0 w-40 h-40 pointer-events-none">
                 <img 
                  src={decorationUrl} 
                  alt="Decoration" 
                  className="w-full h-full object-contain drop-shadow-xl"
                />
              </div>
            </div>
          </div>

          <main className="px-4 -mt-16 relative z-10 space-y-4 pb-24">
            {/* Store Overview Card */}
            <div className="bg-white rounded-2xl p-5 shadow-lg relative">
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={avatarUrl} 
                    alt="Boss" 
                    className="w-12 h-12 rounded-full border-2 border-orange-100"
                  />
                  <div>
                    <div className="flex items-center gap-1 cursor-pointer" onClick={() => setIsStoreMenuOpen(!isStoreMenuOpen)}>
                      <h3 className="font-bold text-gray-800 text-lg">门店概况</h3>
                      <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${isStoreMenuOpen ? 'rotate-180' : ''}`} />
                    </div>
                    <button className="flex items-center gap-0.5 text-xs text-orange-500 hover:text-orange-600 mt-0.5">
                      <span>已授权{currentStore.authorized}个账号</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                    currentStore.trend === 'up' 
                      ? 'text-orange-500 bg-orange-50' 
                      : 'text-green-500 bg-green-50'
                  }`}>
                    {currentStore.trend === 'up' ? (
                      <>
                        <TrendingUp className="w-3 h-3" />
                        <span>数据持续增长</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-3 h-3" />
                        <span>数据有所下降</span>
                      </>
                    )}
                  </div>
                  {currentStore.trend === 'down' && (
                    <button 
                      onClick={() => setShowAnalysis(true)}
                      className="flex items-center gap-1 text-xs text-white bg-gradient-to-r from-blue-500 to-blue-600 px-2 py-1 rounded-full shadow-sm hover:shadow-md active:scale-95 transition-all"
                    >
                      <BrainCircuit className="w-3 h-3" />
                      <span>AI分析</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Store Dropdown Menu */}
              {isStoreMenuOpen && (
                <div className="absolute top-16 left-16 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-20 min-w-[120px]">
                  {stores.map(store => (
                    <button
                      key={store.id}
                      onClick={() => handleStoreChange(store.id)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-orange-50 ${currentStoreId === store.id ? 'text-orange-600 font-medium' : 'text-gray-600'}`}
                    >
                      {store.name}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">视频发布数</span>
                  <div className="flex items-end gap-1">
                    <span className="text-xl font-bold text-gray-800">{currentStore.stats.video}</span>
                    {currentStore.trend === 'up' ? (
                      <ArrowUp className="w-3 h-3 text-orange-500 mb-1" />
                    ) : (
                      <ArrowDown className="w-3 h-3 text-green-500 mb-1" />
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-center border-l border-r border-gray-100">
                  <span className="text-xs text-gray-400 mb-1">观看数量</span>
                  <div className="flex items-end gap-1">
                    <span className="text-xl font-bold text-gray-800">{currentStore.stats.view}</span>
                    {currentStore.trend === 'up' ? (
                      <ArrowUp className="w-3 h-3 text-orange-500 mb-1" />
                    ) : (
                      <ArrowDown className="w-3 h-3 text-green-500 mb-1" />
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 mb-1">线索数量</span>
                  <div className="flex items-end gap-1">
                    <span className="text-xl font-bold text-gray-800">{currentStore.stats.lead}</span>
                    {currentStore.trend === 'up' ? (
                      <ArrowUp className="w-3 h-3 text-orange-500 mb-1" />
                    ) : (
                      <ArrowDown className="w-3 h-3 text-green-500 mb-1" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Analysis Modal */}
            {showAnalysis && (
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-5 shadow-sm border border-blue-100 animate-fade-in relative">
                <button 
                  onClick={() => setShowAnalysis(false)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 mb-3 text-blue-800">
                  <BrainCircuit className="w-5 h-5" />
                  <h3 className="font-bold">AI 数据诊断报告</h3>
                </div>
                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-xl text-sm text-gray-600 shadow-sm">
                    <TypewriterText text={ANALYSIS_REASON} />
                  </div>
                  <div className="bg-blue-600 p-3 rounded-xl text-sm text-white shadow-sm">
                    <TypewriterText text={ANALYSIS_SUGGESTION} />
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3 px-1">
                <h3 className="font-bold text-gray-800 text-lg">能力清单</h3>
                <div className="h-px flex-1 bg-gradient-to-r from-orange-200 to-transparent"></div>
              </div>
              <GridMenu onItemClick={handleGridMenuClick} />
            </div>
          </main>
        </>
      )}

      {activeTab === 'mine' && (
        <>
          <Header theme="light" />
          <main className="pb-24">
            <Mine storeName={currentStore.name} />
          </main>
        </>
      )}
      
      {activeTab === 'template' && (
        <>
          <Header theme="light" />
          <div className="flex items-center justify-center h-[60vh] text-gray-400">
            模板功能开发中...
          </div>
        </>
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
