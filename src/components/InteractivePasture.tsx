import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Utensils, Droplets, Smile, Award, RefreshCw } from 'lucide-react';
import { sounds } from '../utils/audio';
import { EditableSheepPhoto } from './EditableSheepPhoto';
import { SaltieArtworkPhoto } from './SaltieArtworkPhoto';

export const InteractivePasture: React.FC = () => {
  const [happiness, setHappiness] = useState<number>(60);
  const [foodCount, setFoodCount] = useState<number>(0);
  const [waterCount, setWaterCount] = useState<number>(0);
  const [hat, setHat] = useState<string>('🌸 春日编织花环');
  const [currentQuote, setCurrentQuote] = useState<string>('你好呀！今天也要一起玩耍吗？咩~');

  const handleFeedGrass = () => {
    sounds.playWaterDrop();
    setHappiness((prev) => Math.min(100, prev + 15));
    setFoodCount((prev) => prev + 1);
    setCurrentQuote('嚼嚼嚼……盐池的天然野甘草真的太甜太好吃了！咩~ 🌿');
  };

  const handleGiveWater = () => {
    sounds.playWaterDrop();
    setHappiness((prev) => Math.min(100, prev + 15));
    setWaterCount((prev) => prev + 1);
    setCurrentQuote('咕嘟咕嘟……地下弱碱性纯净水好凉爽呀！💧');
  };

  const handleChangeHat = (newHat: string, quote: string) => {
    sounds.playChime();
    setHat(newHat);
    setCurrentQuote(quote);
    setHappiness((prev) => Math.min(100, prev + 10));
  };

  const handleReset = () => {
    sounds.playPop();
    setHappiness(60);
    setFoodCount(0);
    setWaterCount(0);
    setHat('🌸 春日编织花环');
    setCurrentQuote('你好呀！今天也要一起玩耍吗？咩~');
  };

  return (
    <section id="pasture" className="py-16 md:py-24 bg-[#F6F2EB] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8A9A65]/15 text-[#546436] mb-3">
            <Heart className="w-3.5 h-3.5 text-[#EBA5A3] fill-[#EBA5A3]" />
            <span>INTERACTIVE PASTURE · 小羊互动体验</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            喂食、换装与小羊盐可儿互动
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            亲自体验照顾小羊的乐趣，喂食天然草药、更换四季帽饰，提升小羊幸福感
          </p>
        </div>

        {/* Interactive Play Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#E8E1D5] shadow-sm max-w-4xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Sheep Stage */}
            <div className="md:col-span-6 bg-gradient-to-b from-[#FAF7F2] to-[#F6F2EB] rounded-2xl p-6 border border-[#E8E1D5] flex flex-col items-center justify-center text-center relative overflow-hidden">
              
              {/* Happiness Meter Bar */}
              <div className="w-full mb-4">
                <div className="flex justify-between items-center text-xs font-bold text-[#3D3228] mb-1">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-[#EBA5A3] fill-[#EBA5A3]" />
                    小羊幸福指数:
                  </span>
                  <span className="text-[#8C6044] font-mono">{happiness}%</span>
                </div>
                <div className="w-full h-3 bg-[#E8E1D5] rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-[#E0A843] via-[#EBA5A3] to-[#8A9A65] rounded-full transition-all duration-500"
                    style={{ width: `${happiness}%` }}
                  ></div>
                </div>
              </div>

              {/* Sheep Avatar Render - Pure Appreciation Mode */}
              <div className="my-2 w-full flex justify-center">
                <EditableSheepPhoto
                  imageKey="interactive_pasture"
                  className="w-full h-80 sm:h-96 md:h-[420px] rounded-2xl border-4 border-[#E0A843] shadow-xl bg-white"
                  roundedClassName="rounded-2xl"
                  showHoverControls={false}
                >
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    onClick={sounds.playSheepBaa}
                    className="w-full h-full bg-[#6B8E23] flex flex-col items-center justify-center cursor-default relative overflow-hidden"
                  >
                    <SaltieArtworkPhoto
                      variant="full"
                      showBadge={false}
                      className="w-full h-full rounded-xl border-0 shadow-none object-cover"
                    />

                    {/* Ear tag */}
                    <div className="absolute top-3 left-3 bg-[#E0A843] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-md rotate-[-12deg] z-10 border border-amber-600">
                      01
                    </div>

                    {/* Hat Badge */}
                    <div className="absolute top-3 right-3 bg-[#FCFAF7]/95 border-2 border-[#E0A843] rounded-full text-xs font-bold text-[#8C6044] py-1 shadow-md px-3.5 truncate max-w-[200px] z-10 backdrop-blur-xs">
                      {hat}
                    </div>

                    {/* Bottom Label Tag */}
                    <div className="absolute bottom-4 inset-x-6 bg-[#3D3228]/85 backdrop-blur-md px-4 py-1.5 rounded-full z-10 text-center border border-[#E0A843]/60 shadow-md">
                      <span className="text-xs sm:text-sm font-mono font-bold text-amber-300 tracking-wide">
                        SALTIE #01 · 盐池滩羊 原画纯享
                      </span>
                    </div>
                  </motion.div>
                </EditableSheepPhoto>
              </div>

              {/* Quote Bubble */}
              <div className="w-full bg-white p-3 rounded-xl border border-[#E8E1D5] text-xs text-[#3D3228] font-serif italic mt-3 shadow-xs">
                “{currentQuote}”
              </div>

            </div>

            {/* Right: Controls & Actions */}
            <div className="md:col-span-6 space-y-4">
              
              <h3 className="font-serif font-bold text-[#3D3228] text-lg">
                互动指令与照顾
              </h3>

              {/* Actions Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleFeedGrass}
                  className="p-3 bg-[#8A9A65]/10 hover:bg-[#8A9A65]/20 border border-[#8A9A65]/40 rounded-xl text-xs font-bold text-[#546436] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Utensils className="w-4 h-4 text-[#8A9A65]" />
                  <span>喂食野甘草 ({foodCount})</span>
                </button>

                <button
                  onClick={handleGiveWater}
                  className="p-3 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl text-xs font-bold text-sky-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Droplets className="w-4 h-4 text-sky-500" />
                  <span>饮地下甜水 ({waterCount})</span>
                </button>
              </div>

              {/* Change Hat Accessories */}
              <div className="space-y-2 pt-2 border-t border-[#E8E1D5]">
                <label className="text-xs font-bold text-[#3D3228] block">
                  更换四季帽饰 (Hat & Accessories):
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => handleChangeHat('🌸 春日编织花环', '换上了春日野花花环，到处都是花香！🌸')}
                    className="p-2 bg-[#F6F2EB] hover:bg-[#E8E1D5] rounded-lg text-left text-[#5A4D41] cursor-pointer"
                  >
                    🌸 春日编织花环
                  </button>
                  <button
                    onClick={() => handleChangeHat('👒 夏日蓝带草帽', '戴上遮阳草帽，准备去吃西瓜啦！🍉')}
                    className="p-2 bg-[#F6F2EB] hover:bg-[#E8E1D5] rounded-lg text-left text-[#5A4D41] cursor-pointer"
                  >
                    👒 夏日蓝带草帽
                  </button>
                  <button
                    onClick={() => handleChangeHat('🌰 秋日橡果贝雷帽', '贝雷帽顶上有一颗可爱的橡果呢！🌰')}
                    className="p-2 bg-[#F6F2EB] hover:bg-[#E8E1D5] rounded-lg text-left text-[#5A4D41] cursor-pointer"
                  >
                    🌰 秋日橡果贝雷帽
                  </button>
                  <button
                    onClick={() => handleChangeHat('🧣 冬日红白提花围巾', '围上围巾，冬日里暖洋洋的！❄️')}
                    className="p-2 bg-[#F6F2EB] hover:bg-[#E8E1D5] rounded-lg text-left text-[#5A4D41] cursor-pointer"
                  >
                    🧣 冬日提花围巾
                  </button>
                </div>
              </div>

              {/* Level / Stamp Reward Status */}
              {happiness >= 100 && (
                <div className="p-3 bg-[#E0A843]/15 border border-[#E0A843] rounded-xl text-xs text-[#8C6044] font-bold flex items-center gap-2 animate-bounce">
                  <Award className="w-5 h-5 text-[#E0A843]" />
                  <span>恭喜！小羊幸福感爆棚，解锁『01号最佳守护者印章』！✨</span>
                </div>
              )}

              {/* Reset Button */}
              <button
                onClick={handleReset}
                className="text-xs text-[#8C6044] flex items-center gap-1 hover:underline cursor-pointer pt-2"
              >
                <RefreshCw className="w-3 h-3" />
                <span>重新开始照顾</span>
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
