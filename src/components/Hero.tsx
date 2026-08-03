import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Award, ArrowRight, MapPin, Compass, Tag, Camera, CheckCircle2 } from 'lucide-react';
import { BASIC_INFO } from '../data/saltieData';
import { DisplayStyleMode } from '../types';
import { sounds } from '../utils/audio';
import { SaltieArtworkPhoto } from './SaltieArtworkPhoto';
import { EditableSheepPhoto } from './EditableSheepPhoto';

interface HeroProps {
  styleMode: DisplayStyleMode;
  onExploreClick: () => void;
  onInteractingClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  styleMode,
  onExploreClick,
  onInteractingClick,
}) => {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F6F2EB] to-[#FCFAF7] py-12 md:py-20 lg:py-24 border-b border-[#E8E1D5]">
      {/* Background Decorative Rings & Ambient Patterns */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8A9A65]/10 blur-3xl"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-[#E0A843]/15 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-[#EBA5A3]/10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Top Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8A9A65]/15 text-[#546436] border border-[#8A9A65]/30">
                <Award className="w-3.5 h-3.5 text-[#8A9A65]" />
                宁夏盐池滩羊官方IP
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#E0A843]/15 text-[#926510] border border-[#E0A843]/30">
                <Tag className="w-3.5 h-3.5 text-[#E0A843]" />
                国家地理标志 protection #01
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-serif italic text-[#8C6044] bg-[#F6F2EB] border border-[#E8E1D5]">
                <Sparkles className="w-3 h-3 text-[#E0A843]" />
                Pixel Shepherd
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#3D3228] tracking-tight leading-tight">
                盐可儿 <span className="text-3xl sm:text-4xl font-sans font-light text-[#8C6044] block sm:inline">SALTIE</span>
              </h1>
              <p className="text-lg sm:text-xl font-serif italic text-[#8A9A65] font-medium">
                “来自盐碱滩的自然馈赠，温润治愈四季”
              </p>
            </div>

            {/* Editorial Bio Description */}
            <p className="text-sm sm:text-base text-[#5A4D41] leading-relaxed font-sans max-w-xl">
              {BASIC_INFO.storyShort}
            </p>

            {/* Highlighted Characteristics Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-white/80 rounded-xl border border-[#E8E1D5] shadow-xs hover:border-[#8C6044]/40 transition-colors">
                <div className="text-[#8C6044] text-xs font-medium mb-1 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#E0A843]"></span> 专属标志
                </div>
                <div className="text-sm font-bold text-[#3D3228]">01号黄色溯源耳标</div>
                <div className="text-[11px] text-[#8C6044]/70">防伪区分号/产地地标</div>
              </div>

              <div className="p-3 bg-white/80 rounded-xl border border-[#E8E1D5] shadow-xs hover:border-[#8A9A65]/40 transition-colors">
                <div className="text-[#8A9A65] text-xs font-medium mb-1 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#8A9A65]"></span> 萌趣质感
                </div>
                <div className="text-sm font-bold text-[#3D3228]">蓬松3D羊毛发卷</div>
                <div className="text-[11px] text-[#8C6044]/70">粗针北欧提花毛衣</div>
              </div>

              <div className="p-3 bg-white/80 rounded-xl border border-[#E8E1D5] shadow-xs hover:border-[#E0A843]/40 transition-colors col-span-2 sm:col-span-1">
                <div className="text-[#E0A843] text-xs font-medium mb-1 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#E0A843]"></span> 四季收集
                </div>
                <div className="text-sm font-bold text-[#3D3228]">《四季牧场》盲盒手办</div>
                <div className="text-[11px] text-[#8C6044]/70">春/夏/秋/冬全套集结</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={() => {
                  sounds.playChime();
                  onExploreClick();
                }}
                className="px-6 py-3.5 bg-[#8C6044] hover:bg-[#724B33] text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 text-sm cursor-pointer group"
              >
                <span>进入《四季牧场》流沙展厅</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  sounds.playSheepBaa();
                  onInteractingClick();
                }}
                className="px-5 py-3.5 bg-[#FCFAF7] hover:bg-[#F6F2EB] text-[#3D3228] border border-[#E8E1D5] font-medium rounded-xl hover:border-[#8C6044]/50 transition-all flex items-center gap-2 text-sm cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#EBA5A3] fill-[#EBA5A3]" />
                <span>小羊喂食与日常互动</span>
              </button>
            </div>

            {/* Hometown Note */}
            <div className="flex items-center gap-2 text-xs text-[#8C6044]/80 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#8A9A65]" />
              <span>故乡：{BASIC_INFO.hometown} · 盐碱地自然生化产区</span>
            </div>
          </motion.div>

          {/* Right Visual Photo Frame Display Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center"
          >
            {/* Visual Pedestal Photo Frame Container */}
            <div className="relative w-full max-w-lg bg-gradient-to-b from-white via-[#FCFAF7] to-[#F6F2EB] rounded-3xl p-6 sm:p-7 border-2 border-[#E8E1D5] shadow-xl flex flex-col items-center justify-between overflow-hidden group">
              
              {/* Gold Filigree Corner Accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#E0A843]/60 rounded-tl-md"></div>
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#E0A843]/60 rounded-tr-md"></div>
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#E0A843]/60 rounded-bl-md"></div>
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#E0A843]/60 rounded-br-md"></div>

              {/* Pedestal Header Tag */}
              <div className="w-full flex items-center justify-between text-xs border-b border-[#E8E1D5] pb-3 mb-4">
                <span className="font-serif font-bold text-[#8C6044] tracking-widest uppercase flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-[#E0A843]" />
                  <span>SALTIE IP OFFICIAL PHOTO EXHIBIT</span>
                </span>
                <span className="bg-[#E0A843]/20 text-[#8C6044] px-2.5 py-0.5 rounded text-[10px] font-mono font-bold">
                  MODE: {styleMode.toUpperCase()}
                </span>
              </div>

              {/* High-Fidelity Saltie Artwork Photo Render */}
              <div className="w-full relative my-auto cursor-pointer" onClick={sounds.playSheepBaa}>
                <EditableSheepPhoto imageKey="hero" className="w-full aspect-square" badgeText="📷 可点击替换照片">
                  <SaltieArtworkPhoto className="w-full h-full" />
                </EditableSheepPhoto>
              </div>

              {/* Photo Caption & Sound Audio Trigger */}
              <div className="w-full mt-4 pt-3 border-t border-[#E8E1D5] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8A9A65]" />
                  <span className="font-serif font-bold text-[#3D3228]">《盐可儿 01号采药手提篮》官方立绘原画照</span>
                </div>
                <button
                  onClick={sounds.playSheepBaa}
                  className="px-3 py-1 bg-[#8C6044] text-white rounded-lg text-[11px] font-bold hover:bg-[#724B33] transition-colors cursor-pointer"
                >
                  🔊 听咩咩声
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

