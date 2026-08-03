import React, { useState } from 'react';
import { Sparkles, Volume2, VolumeX, Shield, Box, Palette, Layers, ChevronRight, Camera, CloudRain, Lock, Unlock } from 'lucide-react';
import { DisplayStyleMode } from '../types';
import { sounds } from '../utils/audio';
import { GlobalImageManagerModal } from './GlobalImageManagerModal';
import { useImageStore } from '../context/ImageContext';

interface NavbarProps {
  styleMode: DisplayStyleMode;
  setStyleMode: (mode: DisplayStyleMode) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  styleMode,
  setStyleMode,
  setActiveSection,
}) => {
  const { isImageLocked, setIsImageLocked } = useImageStore();
  const [isMuted, setIsMuted] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isImageManagerOpen, setIsImageManagerOpen] = useState(false);

  const handleToggleSound = () => {
    const isPlaying = sounds.toggleAmbientPasture();
    setIsMuted(!isPlaying);
  };


  const navLinks = [
    { id: 'hero', label: '品牌概念' },
    { id: 'profile', label: 'IP三视图' },
    { id: 'expressions', label: '表情图谱' },
    { id: 'seasons', label: '四季牧场' },
    { id: 'wallpaper-generator', label: '✨ AI壁纸工坊' },
    { id: 'origin', label: '盐池地标' },
    { id: 'merch', label: '周边文创' },
    { id: 'pasture', label: '小羊互动' },
    { id: 'visystem', label: 'VI设计规范' },
  ];

  const handleNavClick = (id: string) => {
    sounds.playPop();
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FCFAF7]/90 backdrop-blur-md border-b border-[#E8E1D5] shadow-xs transition-all duration-300">
      {/* Top Banner Tag */}
      <div className="bg-[#8A9A65] text-[#FCFAF7] text-xs py-1 px-4 text-center font-medium flex items-center justify-center gap-2 tracking-wide">
        <Shield className="w-3.5 h-3.5 text-[#E0A843]" />
        <span>国家地理标志保护产品 · 宁夏盐池滩羊IP『盐可儿』官方设计展</span>
        <span className="hidden sm:inline-block text-[#E0A843]">|</span>
        <span className="hidden sm:inline text-white/90">YÁN KĚ ÉR · THE PIXEL SHEPHERD</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#F6F2EB] border-2 border-[#E0A843] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <span className="text-xl">🐑</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg font-bold tracking-wider text-[#3D3228]">SALTIE</span>
                <span className="text-xs bg-[#8C6044]/10 text-[#8C6044] px-1.5 py-0.5 rounded-full font-sans font-medium">盐可儿</span>
              </div>
              <p className="text-[10px] text-[#8C6044]/80 tracking-tight font-serif uppercase">The Pixel Shepherd · 四季牧场</p>
            </div>
          </button>

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="px-2.5 py-1.5 text-xs font-medium text-[#5A4D41] hover:text-[#8C6044] hover:bg-[#F6F2EB] rounded-md transition-all cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Style Mode Switcher & Sound Toggle */}
          <div className="flex items-center gap-2">
            {/* Style Switcher Selector */}
            <div className="hidden sm:flex items-center bg-[#F6F2EB] p-1 rounded-full border border-[#E8E1D5] text-xs">
              <button
                onClick={() => {
                  sounds.playChime();
                  setStyleMode('3d-figurine');
                }}
                className={`px-2.5 py-1 rounded-full flex items-center gap-1 transition-all text-xs font-medium cursor-pointer ${
                  styleMode === '3d-figurine'
                    ? 'bg-[#8C6044] text-white shadow-xs'
                    : 'text-[#6B5C4D] hover:text-[#3D3228]'
                }`}
                title="3D高定手办盲盒质感"
              >
                <Box className="w-3 h-3" />
                <span>3D手办</span>
              </button>
              <button
                onClick={() => {
                  sounds.playChime();
                  setStyleMode('pixel-art');
                }}
                className={`px-2.5 py-1 rounded-full flex items-center gap-1 transition-all text-xs font-medium cursor-pointer ${
                  styleMode === 'pixel-art'
                    ? 'bg-[#8A9A65] text-white shadow-xs'
                    : 'text-[#6B5C4D] hover:text-[#3D3228]'
                }`}
                title="复古像素小羊模式"
              >
                <Palette className="w-3 h-3" />
                <span>像素风</span>
              </button>
              <button
                onClick={() => {
                  sounds.playChime();
                  setStyleMode('vector-2d');
                }}
                className={`px-2.5 py-1 rounded-full flex items-center gap-1 transition-all text-xs font-medium cursor-pointer ${
                  styleMode === 'vector-2d'
                    ? 'bg-[#E0A843] text-white shadow-xs'
                    : 'text-[#6B5C4D] hover:text-[#3D3228]'
                }`}
                title="扁平贴纸插画模式"
              >
                <Layers className="w-3 h-3" />
                <span>2D插画</span>
              </button>
            </div>

            {/* Image Customizer Manager & Lock Status Trigger */}
            <button
              onClick={() => {
                sounds.playPop();
                if (isImageLocked) {
                  // Toggle or show info
                  setIsImageLocked(false);
                  setIsImageManagerOpen(true);
                } else {
                  setIsImageManagerOpen(true);
                }
              }}
              className={`px-2.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer ${
                isImageLocked
                  ? 'bg-[#3D3228] text-amber-300 border border-amber-500/40 hover:bg-[#2A221B]'
                  : 'bg-[#8C6044] hover:bg-[#724B33] text-white'
              }`}
              title={isImageLocked ? '图片当前处于锁定状态（不可更改）。点击可解锁编辑。' : '点击管理/替换图片（点击可锁定）。'}
            >
              {isImageLocked ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">图片已锁定(不可更改)</span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">编辑羊羊图片</span>
                </>
              )}
            </button>

            {/* Sound Toggle */}
            <button
              onClick={handleToggleSound}
              className={`p-2 rounded-full border border-[#E8E1D5] transition-all cursor-pointer flex items-center gap-1.5 px-3 ${
                !isMuted ? 'bg-[#5A738E] text-white shadow-xs' : 'bg-[#F6F2EB] text-[#6B5C4D] hover:bg-[#E8E1D5]'
              }`}
              title={!isMuted ? '关闭下雨声白噪音' : '开启雨声白噪音（舒缓助眠/专注）'}
            >
              <CloudRain className={`w-4 h-4 ${!isMuted ? 'animate-bounce text-blue-200' : ''}`} />
              <span className="text-xs font-bold hidden sm:inline">{!isMuted ? '雨声中' : '雨声白噪音'}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#F6F2EB] border border-[#E8E1D5] text-[#3D3228] cursor-pointer"
            >
              <span className="sr-only">打开菜单</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FCFAF7] border-b border-[#E8E1D5] px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {/* Mobile Image Customizer Button */}
          <button
            onClick={() => {
              sounds.playPop();
              if (isImageLocked) {
                setIsImageLocked(false);
              }
              setIsImageManagerOpen(true);
              setIsMobileMenuOpen(false);
            }}
            className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer ${
              isImageLocked
                ? 'bg-[#3D3228] text-amber-300 border border-amber-500/40'
                : 'bg-[#8C6044] hover:bg-[#724B33] text-white'
            }`}
          >
            {isImageLocked ? (
              <>
                <Lock className="w-4 h-4 text-amber-400" />
                <span>图片当前已锁定 (不可更改)</span>
              </>
            ) : (
              <>
                <span>自定义编辑/上传羊羊图片中心</span>
              </>
            )}
          </button>

          {/* Mobile Style Selector */}
          <div className="flex items-center justify-around bg-[#F6F2EB] p-1.5 rounded-xl border border-[#E8E1D5]">
            <button
              onClick={() => {
                sounds.playChime();
                setStyleMode('3d-figurine');
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg text-center transition-colors ${
                styleMode === '3d-figurine' ? 'bg-[#8C6044] text-white font-bold shadow-xs' : 'text-[#6B5C4D]'
              }`}
            >
              3D手办盲盒
            </button>
            <button
              onClick={() => {
                sounds.playChime();
                setStyleMode('pixel-art');
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg text-center transition-colors ${
                styleMode === 'pixel-art' ? 'bg-[#8A9A65] text-white font-bold shadow-xs' : 'text-[#6B5C4D]'
              }`}
            >
              像素牧场风
            </button>
            <button
              onClick={() => {
                sounds.playChime();
                setStyleMode('vector-2d');
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg text-center transition-colors ${
                styleMode === 'vector-2d' ? 'bg-[#E0A843] text-white font-bold shadow-xs' : 'text-[#6B5C4D]'
              }`}
            >
              2D贴纸插画
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="flex items-center justify-between p-2 text-xs font-medium text-[#3D3228] bg-[#F6F2EB] rounded-lg hover:bg-[#E8E1D5] transition-colors"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#8C6044]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Global Image Upload Manager Modal */}
      <GlobalImageManagerModal
        isOpen={isImageManagerOpen}
        onClose={() => setIsImageManagerOpen(false)}
      />
    </header>
  );
};
