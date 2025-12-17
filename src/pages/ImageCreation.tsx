import { useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Download, Save, ChevronLeft, Store, Car } from 'lucide-react';
import { Header } from '../components/Header';

interface ImageCreationProps {
  onBack: () => void;
}

export const ImageCreation = ({ onBack }: ImageCreationProps) => {
  const [activeMode, setActiveMode] = useState<'template' | 'fusion'>('template');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Mock generation delay
    setTimeout(() => {
      setGeneratedImage("https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20car%20in%20futuristic%20showroom%2C%20cinematic%20lighting%2C%20high%20quality&image_size=landscape_4_3");
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* Header with Back Button */}
      <div className="relative flex items-center justify-center h-14 bg-white shadow-sm px-4 sticky top-0 z-20">
        <button 
          onClick={onBack}
          className="absolute left-4 p-1 text-gray-600 hover:text-gray-900"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">宣传图像创作</h1>
      </div>

      <main className="p-4 space-y-6">
        {/* Mode Switcher */}
        <div className="bg-gray-100 p-1 rounded-xl flex">
          <button
            onClick={() => { setActiveMode('template'); setGeneratedImage(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeMode === 'template' 
                ? 'bg-white text-orange-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            模板生成
          </button>
          <button
            onClick={() => { setActiveMode('fusion'); setGeneratedImage(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeMode === 'fusion' 
                ? 'bg-white text-orange-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Store className="w-4 h-4" />
            门店融合
          </button>
        </div>

        {/* Process Steps */}
        <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
          <h3 className="text-sm font-bold text-orange-800 mb-2">创作流程</h3>
          <div className="flex items-center justify-between text-xs text-orange-600">
            <div className="flex flex-col items-center gap-1">
              <div className="w-6 h-6 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold">1</div>
              <span>上传素材</span>
            </div>
            <div className="h-px flex-1 bg-orange-200 mx-2"></div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-6 h-6 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold">2</div>
              <span>{activeMode === 'template' ? '选择模板' : '智能融合'}</span>
            </div>
            <div className="h-px flex-1 bg-orange-200 mx-2"></div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-6 h-6 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold">3</div>
              <span>一键生成</span>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-orange-500" />
                上传车辆照片
              </div>
            </label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-orange-200 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 mb-2" />
              <span className="text-xs">点击上传或拍摄车辆照片</span>
            </div>
          </div>

          {activeMode === 'fusion' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-orange-500" />
                  上传门店照片
                </div>
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-orange-200 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mb-2" />
                <span className="text-xs">点击上传或拍摄门店照片</span>
              </div>
            </div>
          )}

          {activeMode === 'template' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">选择风格模板</label>
              <div className="grid grid-cols-3 gap-2">
                {['科技未来', '清新自然', '高端商务'].map((style) => (
                  <button key={style} className="p-2 border border-gray-200 rounded-lg text-xs text-gray-600 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 transition-all">
                    {style}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-orange-500 text-white py-3 rounded-xl font-medium shadow-md hover:bg-orange-600 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                正在生成中...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                开始生成作品
              </>
            )}
          </button>
        </div>

        {/* Result Area */}
        {generatedImage && (
          <div className="bg-white rounded-2xl p-5 shadow-sm animate-fade-in">
            <h3 className="font-bold text-gray-800 mb-3">生成结果</h3>
            <div className="rounded-xl overflow-hidden mb-4 shadow-inner">
              <img src={generatedImage} alt="Generated" className="w-full h-auto" />
            </div>
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-95 transition-all">
                <Save className="w-4 h-4" />
                存入暂存盘
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 active:scale-95 transition-all">
                <Download className="w-4 h-4" />
                保存到相册
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
