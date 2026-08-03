import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sun, CloudRain, Snowflake, Flower2, RotateCcw, Move, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FOUR_SEASONS } from '../data/saltieData';
import { SeasonCollection, DisplayStyleMode } from '../types';
import { sounds } from '../utils/audio';
import { EditableSheepPhoto } from './EditableSheepPhoto';

interface FourSeasonsGalleryProps {
  styleMode: DisplayStyleMode;
}

export const FourSeasonsGallery: React.FC<FourSeasonsGalleryProps> = ({ styleMode }) => {
  const [activeSeason, setActiveSeason] = useState<SeasonCollection>(FOUR_SEASONS[0]);
  const [quicksandAngle, setQuicksandAngle] = useState({ x: 0, y: 0 });
  const [isTilting, setIsTilting] = useState(false);

  const getSeasonIcon = (id: string) => {
    switch (id) {
      case 'spring': return <Flower2 className="w-4 h-4 text-[#728F60]" />;
      case 'summer': return <Sun className="w-4 h-4 text-[#3B82F6]" />;
      case 'autumn': return <Sparkles className="w-4 h-4 text-[#C97A3E]" />;
      case 'winter': return <Snowflake className="w-4 h-4 text-[#5A8BA8]" />;
      default: return <Flower2 className="w-4 h-4" />;
    }
  };

  const handleMouseMoveQuicksand = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30; // -15 to 15 deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -30;
    setQuicksandAngle({ x, y });
  };

  const resetQuicksandTilt = () => {
    setQuicksandAngle({ x: 0, y: 0 });
  };

  return (
    <section id="seasons" className="py-16 md:py-24 bg-[#FCFAF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8C6044]/10 text-[#8C6044] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E0A843]" />
            <span>SALTIE'S FOUR SEASONS PASTURE · 《盐可儿的四季牧场》</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            四季牧场盲盒手办 & 流沙徽章全系列
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            探索春日花园、夏日清凉、秋日丰收与冬日雪景的专属装扮与液体流沙交互
          </p>
        </div>

        {/* Four Seasons Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-[#F6F2EB] p-1.5 rounded-2xl border border-[#E8E1D5] gap-1 sm:gap-2 max-w-full overflow-x-auto">
            {FOUR_SEASONS.map((season) => {
              const isSelected = activeSeason.id === season.id;
              return (
                <button
                  key={season.id}
                  onClick={() => {
                    sounds.playChime();
                    setActiveSeason(season);
                    resetQuicksandTilt();
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-white text-[#3D3228] shadow-md border border-[#E8E1D5] font-bold'
                      : 'text-[#6B5C4D] hover:text-[#3D3228] hover:bg-white/50'
                  }`}
                >
                  {getSeasonIcon(season.id)}
                  <span>{season.name}</span>
                  <span className="text-[10px] opacity-60 font-serif italic hidden sm:inline">
                    {season.enName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Season Detail Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            
            {/* Left Column: 3D Resin Figurine Model Render Card */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] shadow-sm flex flex-col justify-between">
              
              <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-3 mb-6">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#3D3228]">
                    {activeSeason.title}
                  </h3>
                  <p className="text-xs font-serif italic text-[#8C6044]">
                    {activeSeason.subtitle}
                  </p>
                </div>
                <span 
                  className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-xs"
                  style={{ backgroundColor: activeSeason.themeColor }}
                >
                  {activeSeason.enName}
                </span>
              </div>

              {/* Figurine Stage Box */}
              <div className="relative w-full min-h-[380px] sm:min-h-[420px] bg-gradient-to-b from-[#FAF7F2] to-[#F6F2EB] rounded-3xl border-2 border-[#E8E1D5] p-3 sm:p-5 flex flex-col items-center justify-center overflow-hidden">
                
                {/* Seasonal Background Glow */}
                <div 
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{ backgroundColor: activeSeason.themeColor }}
                ></div>

                {/* Figurine Graphic Display */}
                <div className="relative w-full h-full flex flex-col items-center justify-center cursor-pointer" onClick={sounds.playSheepBaa}>
                  
                  {/* Outfit Render */}
                  <EditableSheepPhoto imageKey={`season_${activeSeason.id}`} className="w-full max-w-md h-[300px] sm:h-[340px] rounded-3xl shadow-md border-2 border-[#E0A843]/40" badgeText="📷 替换手办照片">
                    <div className="w-full h-full bg-white rounded-3xl border-2 border-[#E8E1D5] p-4 shadow-lg flex flex-col items-center justify-center relative">
                      {/* Head & Ear tag */}
                      <div className="relative w-32 h-32 bg-[#F8F5EE] rounded-full border-2 border-[#8C6044] flex items-center justify-center shadow-xs">
                        {/* Top Headwear */}
                        <div className="absolute -top-4 inset-x-1 h-8 bg-[#FCFAF7] rounded-full border border-[#E0A843] flex items-center justify-center text-xs font-bold text-[#8C6044] shadow-xs">
                          {activeSeason.headwear}
                        </div>
                        {/* Ear Tag */}
                        <div className="absolute top-1 left-0 bg-[#E0A843] text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs rotate-[-12deg]">
                          01
                        </div>
                        {/* Eyes */}
                        <div className="flex flex-col items-center mt-2">
                          <span className="text-2xl">👀</span>
                          <span className="text-xs font-bold text-[#8C6044] mt-1">ω</span>
                        </div>
                      </div>

                      {/* Outfit & Accessory */}
                      <div 
                        className="w-32 h-16 rounded-b-2xl mt-1 flex flex-col items-center justify-center text-white text-[10px] font-mono shadow-xs p-1 text-center"
                        style={{ backgroundColor: activeSeason.themeColor }}
                      >
                        <span className="font-bold">{activeSeason.outfitName}</span>
                        <span className="text-amber-200 text-[9px]">【配饰】{activeSeason.accessory}</span>
                      </div>
                    </div>
                  </EditableSheepPhoto>

                  <p className="text-[11px] text-[#8C6044] mt-2 font-medium">
                    《盐可儿的四季牧场》 3D树脂高定盲盒手办
                  </p>
                </div>

              </div>

              {/* Texture Breakdown Specs */}
              <div className="mt-6 space-y-2">
                <h4 className="text-xs font-serif font-bold text-[#8C6044] uppercase tracking-wider">
                  细节与工艺亮点 (Texture Highlights)
                </h4>
                <div className="space-y-1.5">
                  {activeSeason.textureDetails.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#5A4D41] bg-[#F6F2EB] p-2 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8A9A65] mt-0.5 shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Quicksand Pin Simulator (流沙徽章模拟器) */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Quicksand Pin Simulator Box */}
              <div className="bg-gradient-to-br from-white via-[#FCFAF7] to-[#F6F2EB] rounded-3xl p-6 border-2 border-[#E0A843]/60 shadow-md">
                
                <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#E0A843]" />
                    <h4 className="font-serif font-bold text-[#3D3228] text-base">
                      {activeSeason.name}流沙金粉徽章模拟器 (Interactive Quicksand Pin)
                    </h4>
                  </div>
                  <button
                    onClick={resetQuicksandTilt}
                    className="p-1.5 rounded-lg bg-[#F6F2EB] text-[#8C6044] hover:bg-[#E8E1D5] text-xs flex items-center gap-1 cursor-pointer"
                    title="重置位置"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>复位</span>
                  </button>
                </div>

                <p className="text-xs text-[#6B5C4D] mb-4 flex items-center gap-1">
                  <Move className="w-3.5 h-3.5 text-[#E0A843]" />
                  把鼠标移到下方的圆框徽章上移动，体验真实液体流沙与金粉散落倾斜效果：
                </p>

                {/* Interactive Tiltable Quicksand Pin Disc */}
                <div className="flex justify-center my-6">
                  <motion.div
                    onMouseMove={handleMouseMoveQuicksand}
                    onMouseLeave={resetQuicksandTilt}
                    animate={{ rotateX: quicksandAngle.y, rotateY: quicksandAngle.x }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className="relative w-56 h-56 rounded-full border-4 border-[#E0A843] bg-gradient-to-b from-[#FCFAF7] to-[#EFEAE1] shadow-2xl p-3 flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden group select-none"
                    style={{ perspective: 1000 }}
                  >
                    {/* Outer Gold Ring Stamp */}
                    <div className="absolute inset-1 rounded-full border-2 border-[#E0A843]/40 border-dashed pointer-events-none"></div>

                    {/* Floating Liquid Particles Layer */}
                    <div 
                      className="absolute inset-0 pointer-events-none transition-transform duration-300"
                      style={{
                        transform: `translate(${quicksandAngle.x * 0.8}px, ${quicksandAngle.y * 0.8}px)`,
                      }}
                    >
                      <span className="absolute top-4 left-6 text-xl opacity-80">✨</span>
                      <span className="absolute bottom-6 right-8 text-lg opacity-90">🌸</span>
                      <span className="absolute top-10 right-10 text-xs opacity-70">⭐</span>
                      <span className="absolute bottom-10 left-10 text-sm opacity-80">💫</span>
                    </div>

                    {/* Center Saltie Face Pin Stamp */}
                    <div className="relative z-10 w-36 h-36 bg-[#FCFAF7] rounded-full border-2 border-[#8C6044] flex flex-col items-center justify-center shadow-md">
                      <div className="text-3xl">🐑</div>
                      <span className="text-[10px] font-bold text-[#8C6044] mt-1 font-serif">
                        {activeSeason.enName.toUpperCase()} PIN
                      </span>
                      <span className="text-[8px] text-[#8C6044]/80">SALTIE QUICKSAND</span>
                    </div>

                    {/* Gold Leaf Gloss Accent */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none rounded-full"></div>
                  </motion.div>
                </div>

                <div className="text-center text-xs text-[#8C6044] font-medium bg-white/80 p-3 rounded-xl border border-[#E8E1D5]">
                  {activeSeason.quicksandElement}
                </div>

              </div>

              {/* Pins Collection List */}
              <div className="bg-white rounded-3xl p-6 border-2 border-[#E8E1D5] shadow-xs space-y-3">
                <h4 className="font-serif font-bold text-[#3D3228] text-sm">
                  {activeSeason.name}专属徽章组 (Pin Collection)
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {activeSeason.pins.map((pin, index) => (
                    <div key={index} className="p-3 bg-[#F6F2EB] rounded-xl border border-[#E8E1D5] flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white border border-[#E0A843] flex items-center justify-center text-lg shadow-xs">
                        🏷️
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#3D3228]">{pin.name}</div>
                        <div className="text-[10px] text-[#8C6044]">{pin.imageDesc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
