import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ShieldCheck, Heart, Sparkles, MapPin, Gift, Tag, Info } from 'lucide-react';
import { BASIC_INFO, BODY_HOTSPOTS } from '../data/saltieData';
import { DisplayStyleMode, Hotspot } from '../types';
import { sounds } from '../utils/audio';
import { SaltieArtworkPhoto } from './SaltieArtworkPhoto';
import { EditableSheepPhoto } from './EditableSheepPhoto';

interface CharacterProfileProps {
  styleMode: DisplayStyleMode;
}

export const CharacterProfile: React.FC<CharacterProfileProps> = ({ styleMode }) => {
  const [viewAngle, setViewAngle] = useState<'front' | 'side' | 'back'>('front');
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(BODY_HOTSPOTS[0]);
  const [activeTab, setActiveTab] = useState<'story' | 'specs' | 'hobbies'>('story');

  return (
    <section id="profile" className="py-16 md:py-24 bg-[#FCFAF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8C6044]/10 text-[#8C6044] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E0A843]" />
            <span>IP DESIGN BLUEPRINT · 三视图与特征解析</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            『盐可儿』角色形象与设计规范
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            将宁夏盐池滩羊的地理标志特征与治愈系盲盒手办美学完美结合
          </p>
        </div>

        {/* 3-View Diagram & Interactive Inspection Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 3-View Interactive Diagram Stage */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] shadow-sm relative">
            
            {/* View Angle Switcher Tabs */}
            <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-serif font-bold text-[#8C6044] uppercase tracking-wider">视图选择:</span>
                <div className="flex bg-[#F6F2EB] p-1 rounded-xl border border-[#E8E1D5] text-xs">
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setViewAngle('front');
                    }}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                      viewAngle === 'front' ? 'bg-[#8C6044] text-white shadow-xs' : 'text-[#6B5C4D] hover:text-[#3D3228]'
                    }`}
                  >
                    1. 正面展示 / Front
                  </button>
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setViewAngle('side');
                    }}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                      viewAngle === 'side' ? 'bg-[#8C6044] text-white shadow-xs' : 'text-[#6B5C4D] hover:text-[#3D3228]'
                    }`}
                  >
                    2. 侧面展示 / Side
                  </button>
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setViewAngle('back');
                    }}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                      viewAngle === 'back' ? 'bg-[#8C6044] text-white shadow-xs' : 'text-[#6B5C4D] hover:text-[#3D3228]'
                    }`}
                  >
                    3. 背面展示 / Back
                  </button>
                </div>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#8A9A65] font-mono bg-[#8A9A65]/10 px-2.5 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" /> 溯源耳标 01
              </span>
            </div>

            {/* Stage Canvas */}
            <div className="relative w-full h-[380px] sm:h-[420px] bg-gradient-to-b from-[#FAF7F2] to-[#F6F2EB] rounded-2xl border border-[#E8E1D5] flex items-center justify-center overflow-hidden">
              
              {/* Background Grid Lines for Technical Blueprint feel */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#e8e1d5_1px,transparent_1px),linear-gradient(to_bottom,#e8e1d5_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>

              {/* Angle View Display */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewAngle}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 flex flex-col items-center justify-center text-center p-4"
                >
                  {/* Front View Render */}
                  {viewAngle === 'front' && (
                    <div className="relative flex flex-col items-center w-full max-w-sm">
                      <div className="w-full aspect-square relative rounded-2xl overflow-hidden shadow-md">
                        <EditableSheepPhoto imageKey="blueprint_front" className="w-full h-full">
                          <SaltieArtworkPhoto className="w-full h-full" showBadge={false} />
                        </EditableSheepPhoto>
                      </div>
                      <span className="mt-3 text-xs font-serif font-bold text-[#8C6044] bg-white px-3 py-1 rounded-full border border-[#E8E1D5]">
                        【正面 VIEW 1】盐可儿采药立绘原画照 (01号耳标/草药篮)
                      </span>
                    </div>
                  )}

                  {/* Side View Render */}
                  {viewAngle === 'side' && (
                    <div className="relative flex flex-col items-center w-full max-w-sm">
                      <div className="w-full aspect-square relative rounded-2xl overflow-hidden shadow-md">
                        <EditableSheepPhoto imageKey="blueprint_side" className="w-full h-full">
                          <div className="w-full h-full bg-[#8A9A65]/10 border-2 border-[#8A9A65] p-4 flex flex-col items-center justify-center relative">
                            <div className="relative w-32 h-36 bg-[#F8F5EE] rounded-full border-2 border-[#8C6044] flex items-center justify-center shadow-xs">
                              <div className="absolute top-2 left-2 bg-[#E0A843] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                                01
                              </div>
                              <div className="flex flex-col items-center ml-2">
                                <div className="text-3xl">👁️</div>
                                <div className="text-xs text-[#8C6044] font-bold mt-1">侧颜轮廓线条</div>
                              </div>
                            </div>
                            <div className="w-32 h-16 bg-[#8C6044] rounded-b-2xl mt-2 flex items-center justify-center text-white text-xs font-mono font-bold">
                              斜挎野草花篮包
                            </div>
                          </div>
                        </EditableSheepPhoto>
                      </div>
                      <span className="mt-3 text-xs font-serif font-bold text-[#8A9A65] bg-white px-3 py-1 rounded-full border border-[#E8E1D5]">
                        【侧面 VIEW 2】侧面线条与斜挎包背带
                      </span>
                    </div>
                  )}

                  {/* Back View Render */}
                  {viewAngle === 'back' && (
                    <div className="relative flex flex-col items-center w-full max-w-sm">
                      <div className="w-full aspect-square relative rounded-2xl overflow-hidden shadow-md">
                        <EditableSheepPhoto imageKey="blueprint_back" className="w-full h-full">
                          <div className="w-full h-full bg-[#8C6044]/10 border-2 border-[#8C6044] p-4 flex flex-col items-center justify-center relative">
                            <div className="relative w-32 h-36 bg-[#F8F5EE] rounded-full border-2 border-[#8C6044] flex flex-col items-center justify-center shadow-xs">
                              <span className="text-4xl">☁️</span>
                              <span className="text-xs text-[#8C6044] font-bold mt-1">蓬松后脑羊毛</span>
                            </div>
                            <div className="w-32 h-16 bg-[#8C6044] rounded-b-2xl mt-2 flex flex-col items-center justify-center text-white text-xs font-bold">
                              <span>后背北欧提花</span>
                              <span className="text-amber-200">⚪ 迷你球形小尾巴</span>
                            </div>
                          </div>
                        </EditableSheepPhoto>
                      </div>
                      <span className="mt-3 text-xs font-serif font-bold text-[#8C6044] bg-white px-3 py-1 rounded-full border border-[#E8E1D5]">
                        【背面 VIEW 3】球形小尾巴与提花后背
                      </span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Interactive Hotspot Buttons Overlay */}
              {viewAngle === 'front' && BODY_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => {
                    sounds.playChime();
                    setActiveHotspot(spot);
                  }}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer z-20 ${
                    activeHotspot?.id === spot.id
                      ? 'bg-[#E0A843] text-white ring-4 ring-[#E0A843]/30 scale-125 shadow-lg'
                      : 'bg-white text-[#8C6044] border-2 border-[#8C6044] hover:bg-[#8C6044] hover:text-white'
                  }`}
                  title={spot.title}
                >
                  📍
                </button>
              ))}
            </div>

            {/* Hotspots Quick Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#6B5C4D] font-medium mr-1">点击特征热点:</span>
              {BODY_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => {
                    sounds.playPop();
                    setActiveHotspot(spot);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeHotspot?.id === spot.id
                      ? 'bg-[#8C6044] text-white shadow-xs'
                      : 'bg-[#F6F2EB] text-[#5A4D41] hover:bg-[#E8E1D5]'
                  }`}
                >
                  {spot.title}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Character Information & Active Feature Inspector */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Active Hotspot Detail Card */}
            {activeHotspot && (
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-[#FAF7F2] to-[#FCFAF7] rounded-3xl p-6 border-2 border-[#E0A843]/60 shadow-md relative overflow-hidden"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#E0A843] animate-ping"></span>
                    <span className="text-xs font-mono font-bold text-[#8C6044] uppercase tracking-wider">FEATURE INSPECTION</span>
                  </div>
                  <span className="text-xs bg-[#E0A843]/20 text-[#8C6044] px-2 py-0.5 rounded font-bold">
                    细节标号 #{activeHotspot.id}
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-[#3D3228] mt-3">
                  {activeHotspot.title}
                </h3>
                <p className="text-xs font-serif italic text-[#8C6044] mb-3">
                  {activeHotspot.titleEn}
                </p>

                <p className="text-sm text-[#5A4D41] leading-relaxed font-sans bg-white/80 p-3.5 rounded-xl border border-[#E8E1D5]">
                  {activeHotspot.description}
                </p>
              </motion.div>
            )}

            {/* Profile Bio Tabs Container */}
            <div className="bg-white rounded-3xl p-6 border-2 border-[#E8E1D5] shadow-xs">
              
              {/* Profile Nav Tabs */}
              <div className="flex border-b border-[#E8E1D5] mb-4 text-xs font-medium">
                <button
                  onClick={() => setActiveTab('story')}
                  className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'story'
                      ? 'border-[#8C6044] text-[#8C6044] font-bold'
                      : 'border-transparent text-[#6B5C4D] hover:text-[#3D3228]'
                  }`}
                >
                  背景故事 (Story)
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'specs'
                      ? 'border-[#8C6044] text-[#8C6044] font-bold'
                      : 'border-transparent text-[#6B5C4D] hover:text-[#3D3228]'
                  }`}
                >
                  基础档案 (Specs)
                </button>
                <button
                  onClick={() => setActiveTab('hobbies')}
                  className={`pb-2.5 px-3 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'hobbies'
                      ? 'border-[#8C6044] text-[#8C6044] font-bold'
                      : 'border-transparent text-[#6B5C4D] hover:text-[#3D3228]'
                  }`}
                >
                  喜好与格言 (Hobbies)
                </button>
              </div>

              {/* Tab Contents */}
              <div className="text-xs text-[#5A4D41] space-y-3 font-sans">
                {activeTab === 'story' && (
                  <div className="space-y-2 leading-relaxed">
                    <p className="text-sm text-[#3D3228] font-serif font-medium">
                      “在宁夏盐池广袤的盐碱滩上，孕育着大自然最纯粹的奇迹。”
                    </p>
                    <p>
                      盐可儿是盐池滩羊的拟人化IP守护者。她生长在得天独厚的自然环境中，每天食用甘草、苦豆子等天然草药，饮用弱碱性地下甜水。
                    </p>
                    <p>
                      她的使命是将这种来自自然馈赠的温暖与鲜美，化作治愈四季的陪伴，传递给每一位遇到她的人。
                    </p>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 bg-[#F6F2EB] rounded-lg">
                      <span className="text-[#8C6044] font-bold block">名字：</span>
                      <span>{BASIC_INFO.name} ({BASIC_INFO.enName})</span>
                    </div>
                    <div className="p-2 bg-[#F6F2EB] rounded-lg">
                      <span className="text-[#8C6044] font-bold block">物种：</span>
                      <span>{BASIC_INFO.species}</span>
                    </div>
                    <div className="p-2 bg-[#F6F2EB] rounded-lg">
                      <span className="text-[#8C6044] font-bold block">溯源耳标：</span>
                      <span className="text-[#E0A843] font-bold">#{BASIC_INFO.earTag} (国家地标)</span>
                    </div>
                    <div className="p-2 bg-[#F6F2EB] rounded-lg">
                      <span className="text-[#8C6044] font-bold block">性格：</span>
                      <span>{BASIC_INFO.personality}</span>
                    </div>
                  </div>
                )}

                {activeTab === 'hobbies' && (
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 bg-[#F6F2EB] p-2.5 rounded-xl">
                      <Heart className="w-4 h-4 text-[#EBA5A3] mt-0.5 shrink-0" />
                      <div>
                        <span className="font-bold text-[#8C6044] block">兴趣爱好：</span>
                        <span>{BASIC_INFO.hobbies}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-[#F6F2EB] p-2.5 rounded-xl">
                      <Sparkles className="w-4 h-4 text-[#E0A843] mt-0.5 shrink-0" />
                      <div>
                        <span className="font-bold text-[#8C6044] block">座右铭：</span>
                        <span className="italic font-serif">“{BASIC_INFO.motto}”</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
