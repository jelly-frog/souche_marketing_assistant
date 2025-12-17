import { useState, useEffect } from 'react';
import { ChevronLeft, Car, ChevronDown, Sparkles, Copy, Send, CheckCircle, ShieldCheck, Image as ImageIcon, Upload } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';

interface CopywritingGenerationProps {
  onBack: () => void;
}

const mockCars = [
  { id: 1, name: 'Model Y 2024款 后轮驱动版' },
  { id: 2, name: '小米SU7 Max 创始版' },
  { id: 3, name: '问界M9 Ultra 六座版' },
];

// Component to render typewriter text
const TypewriterText = ({ text, className = "" }: { text: string, className?: string }) => {
  const { displayedText } = useTypewriter(text, 20);
  return <div className={`whitespace-pre-wrap ${className}`}>{displayedText}</div>;
};

export const CopywritingGeneration = ({ onBack }: CopywritingGenerationProps) => {
  const [selectedCar, setSelectedCar] = useState<number | null>(null);
  const [isCarDropdownOpen, setIsCarDropdownOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'red' | 'dou'>('red');
  const [wordCount, setWordCount] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{ text: string; tips: string } | null>(null);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [publishImage, setPublishImage] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedContent(null); // Reset content before generating new
    setTimeout(() => {
      setGeneratedContent({
        text: "🔥这颜值谁能顶得住！#小米SU7 #DreamCar\n\n终于提车啦！🎉 讲真，实车比照片还要惊艳！流线型车身设计，回头率简直爆表！🚀\n\n✨驾驶体验：\n推背感十足，操控精准，每一个转弯都稳如老狗！底盘调教真的绝绝子，过减速带也超舒适。\n\n💡智能座舱：\n大屏交互超丝滑，语音助手响应神速，完全解放双手！氛围灯一开，科技感拉满！\n\n🔋续航表现：\n目前开了几天，续航达成率很高，完全没有里程焦虑！\n\n总之，早买早享受！集美们冲鸭！💖",
        tips: "1. 建议在晚高峰发布（18:00-20:00），此时流量最大。\n2. 封面图建议使用高饱和度的车辆特写，吸引点击。\n3. 评论区积极互动，回复前5条评论可增加权重。\n4. 避免使用“最”、“第一”等极限词，防止违规限流。"
      });
      setIsGenerating(false);
    }, 2000);
  };

  const handlePublish = () => {
    // Mock jump to external app
    const url = selectedPlatform === 'red' ? 'xhs://' : 'snssdk1128://';
    window.location.href = url;
    // In a real app, we would copy content to clipboard first
    navigator.clipboard.writeText(generatedContent?.text || '');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* Header */}
      <div className="relative flex items-center justify-center h-14 bg-white shadow-sm px-4 sticky top-0 z-20">
        <button onClick={onBack} className="absolute left-4 p-1 text-gray-600 hover:text-gray-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">爆款文案生成</h1>
      </div>

      <main className="p-4 space-y-4">
        {/* Features Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <h3 className="font-bold">AI 智能流量引擎</h3>
            </div>
          </div>
          <div className="flex gap-4 text-xs text-blue-100">
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg backdrop-blur-sm">
              <CheckCircle className="w-3 h-3 text-green-300" />
              懂流量规则
            </div>
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg backdrop-blur-sm">
              <ShieldCheck className="w-3 h-3 text-green-300" />
              懂屏蔽规则
            </div>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-5">
          {/* Car Selection */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">选择推广车辆</label>
            <button 
              onClick={() => setIsCarDropdownOpen(!isCarDropdownOpen)}
              className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl text-left hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center gap-2 text-gray-700">
                <Car className="w-4 h-4 text-gray-400" />
                {selectedCar ? mockCars.find(c => c.id === selectedCar)?.name : '请选择车辆'}
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isCarDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isCarDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-xl z-10 max-h-60 overflow-y-auto">
                {mockCars.map(car => (
                  <button
                    key={car.id}
                    onClick={() => { setSelectedCar(car.id); setIsCarDropdownOpen(false); }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm text-gray-700 border-b border-gray-50 last:border-0"
                  >
                    {car.name}
                  </button>
                ))}
                <button className="w-full text-left px-4 py-3 text-blue-600 text-sm font-medium hover:bg-blue-50 flex items-center gap-1">
                  + 录入新车辆
                </button>
              </div>
            )}
          </div>

          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">发布平台</label>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedPlatform('red')}
                className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  selectedPlatform === 'red' 
                    ? 'border-red-500 bg-red-50 text-red-600' 
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                小红书
              </button>
              <button
                onClick={() => setSelectedPlatform('dou')}
                className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  selectedPlatform === 'dou' 
                    ? 'border-gray-800 bg-gray-50 text-gray-900' 
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                抖音
              </button>
            </div>
          </div>

          {/* Word Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">文案字数</label>
            <div className="grid grid-cols-4 gap-2">
              {[50, 100, 150, 200].map(count => (
                <button
                  key={count}
                  onClick={() => setWordCount(count)}
                  className={`py-2 rounded-lg text-xs font-medium transition-all ${
                    wordCount === count
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {count}字
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !selectedCar}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium shadow-lg hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                正在生成爆款文案...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                生成文案
              </>
            )}
          </button>
        </div>

        {/* Generated Result */}
        {generatedContent && (
          <div className="space-y-4 animate-fade-in">
            {/* Content Card */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800">生成结果</h3>
                <button 
                  onClick={() => navigator.clipboard.writeText(generatedContent.text)}
                  className="text-xs text-blue-600 flex items-center gap-1 hover:bg-blue-50 px-2 py-1 rounded-md transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  复制文案
                </button>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 leading-relaxed">
                <TypewriterText text={generatedContent.text} />
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-yellow-50 rounded-2xl p-5 border border-yellow-100">
              <h3 className="font-bold text-yellow-800 mb-3 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI 发布建议
              </h3>
              <div className="text-xs text-yellow-700 leading-relaxed">
                <TypewriterText text={generatedContent.tips} />
              </div>
            </div>

            {/* Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 pb-safe">
              <button 
                onClick={() => setShowPublishModal(true)}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-medium shadow-lg hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                一键发布
              </button>
            </div>
            <div className="h-20"></div> {/* Spacer for fixed footer */}
          </div>
        )}
      </main>

      {/* Image Upload Modal for Publishing */}
      {showPublishModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 animate-slide-up">
            <h3 className="text-lg font-bold text-gray-800 mb-4">发布配图</h3>
            <p className="text-sm text-gray-500 mb-4">一键发布需要上传至少一张配图</p>
            
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 mb-6 hover:bg-gray-50 cursor-pointer transition-colors relative overflow-hidden">
              {publishImage ? (
                <img src={publishImage} alt="Upload" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <>
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs">点击上传图片</span>
                </>
              )}
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => setPublishImage(e.target?.result as string);
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowPublishModal(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200"
              >
                取消
              </button>
              <button 
                onClick={handlePublish}
                disabled={!publishImage}
                className="flex-1 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                确认发布
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
