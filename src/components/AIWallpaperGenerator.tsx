import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Download, Phone, Monitor, Smartphone, RefreshCw, Wand2, Type, Calendar, Image as ImageIcon, Check, Share2 } from 'lucide-react';
import { sounds } from '../utils/audio';
import { useImageStore } from '../context/ImageContext';
import { SaltieArtworkPhoto } from './SaltieArtworkPhoto';

interface WallpaperPreset {
  id: string;
  name: string;
  season: 'spring' | 'summer' | 'autumn' | 'winter' | 'starry';
  bgGradient: string[];
  textColor: string;
  accentColor: string;
  quote: string;
  particles: string[];
  description: string;
}

const WALLPAPER_PRESETS: WallpaperPreset[] = [
  {
    id: 'spring-meadow',
    name: '🌸 春 · 盐池草木萌发',
    season: 'spring',
    bgGradient: ['#6B8E23', '#8A9A65', '#A3B18A', '#D4A373'],
    textColor: '#FFFFFF',
    accentColor: '#FDE047',
    quote: '心中有草原，到哪里都是风景 🐑✨',
    particles: ['🌸', '🍃', '✨', '🌼'],
    description: '春日暖阳下的草木甘草芳香，充满治愈与生机。',
  },
  {
    id: 'summer-sunset',
    name: '☀️ 夏 · 盐池红柳霞光',
    season: 'summer',
    bgGradient: ['#D97706', '#EA580C', '#C2410C', '#7C2D12'],
    textColor: '#FFFBEB',
    accentColor: '#FBBF24',
    quote: '温柔且有力量，向阳而生 🌅🌾',
    particles: ['☀️', '✨', '🌾', '🔥'],
    description: '红柳与白霞交相辉映的壮丽夏夜景象。',
  },
  {
    id: 'autumn-harvest',
    name: '🍂 秋 · 贺兰金色牧场',
    season: 'autumn',
    bgGradient: ['#B45309', '#78350F', '#92400E', '#451A03'],
    textColor: '#FEF3C7',
    accentColor: '#F59E0B',
    quote: '每一个认真生活的人，都值得被温柔以待 🍂🌾',
    particles: ['🍂', '🌾', '🍁', '✨'],
    description: '贺兰山下收获甘草与天然中草药的金色沉淀。',
  },
  {
    id: 'winter-snow',
    name: '❄️ 冬 · 贺兰积雪温泉',
    season: 'winter',
    bgGradient: ['#1E3A8A', '#3B82F6', '#60A5FA', '#93C5FD'],
    textColor: '#FFFFFF',
    accentColor: '#BAE6FD',
    quote: '积雪终将消融，春天定会如约而至 ❄️☁️',
    particles: ['❄️', '✨', '☁️', '⭐'],
    description: '宁静皑皑白雪与盐可儿温暖针织毛衣的拥抱。',
  },
  {
    id: 'starry-dreams',
    name: '🌌 梦 · 贺兰夜空星语',
    season: 'starry',
    bgGradient: ['#0F172A', '#1E1B4B', '#312E81', '#4C1D95'],
    textColor: '#F3E8FF',
    accentColor: '#C084FC',
    quote: '愿你今夜好梦，梦里有漫天繁星 🌙⭐',
    particles: ['⭐', '✨', '🌙', '💫'],
    description: '大漠孤烟直，长河落日圆后的梦幻神秘星空。',
  },
];

export const AIWallpaperGenerator: React.FC = () => {
  const { getImage } = useImageStore();
  const [selectedPreset, setSelectedPreset] = useState<WallpaperPreset>(WALLPAPER_PRESETS[0]);
  const [deviceFormat, setDeviceFormat] = useState<'mobile' | 'desktop' | 'watch'>('mobile');
  const [customQuote, setCustomQuote] = useState<string>(WALLPAPER_PRESETS[0].quote);
  const [showDateOverlay, setShowDateOverlay] = useState<boolean>(true);
  const [mascotScale, setMascotScale] = useState<number>(1.0);
  const [showWatermark, setShowWatermark] = useState<boolean>(true);
  const [poseExpression, setPoseExpression] = useState<'herbal' | 'wink' | 'love' | 'relax'>('herbal');
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [aiPromptInput, setAiPromptInput] = useState<string>('盐可儿在四季草木萌发的盐池牧场上，身穿毛衣手提采药草花篮');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync custom quote when preset changes
  const handleSelectPreset = (preset: WallpaperPreset) => {
    sounds.playPop();
    setSelectedPreset(preset);
    setCustomQuote(preset.quote);
  };

  // Trigger AI Enhancer Prompt
  const handleAIEnhance = () => {
    sounds.playChime();
    setIsGeneratingAI(true);
    setTimeout(() => {
      setIsGeneratingAI(false);
      sounds.playChime();
    }, 800);
  };

  // Download Wallpaper from Canvas
  const handleDownloadWallpaper = () => {
    sounds.playChime();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `Saltie-Wallpaper-${selectedPreset.season}-${deviceFormat}.png`;
    link.href = dataUrl;
    link.click();
  };

  // Draw Canvas Wallpaper
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas size
    let width = 1080;
    let height = 1920;
    if (deviceFormat === 'desktop') {
      width = 1920;
      height = 1080;
    } else if (deviceFormat === 'watch') {
      width = 1080;
      height = 1080;
    }

    canvas.width = width;
    canvas.height = height;

    // 1. Draw Background Gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    const colors = selectedPreset.bgGradient;
    colors.forEach((c, idx) => {
      grad.addColorStop(idx / (colors.length - 1), c);
    });
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Subtle Pattern / Stars / Particles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 4 + 1;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating Particles Emojis
    ctx.font = `${width * 0.04}px sans-serif`;
    selectedPreset.particles.forEach((p, idx) => {
      const px = ((idx * 270 + 120) % width);
      const py = ((idx * 380 + 200) % height);
      ctx.fillText(p, px, py);
    });

    // 3. Draw Saltie Mascot Character Centerpiece
    const centerX = width / 2;
    const centerY = deviceFormat === 'desktop' ? height * 0.48 : height * 0.42;
    const baseMascotRadius = deviceFormat === 'desktop' ? height * 0.28 : width * 0.28;
    const mascotRadius = baseMascotRadius * mascotScale;

    // Gold Glowing Circle Frame
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, mascotRadius + 16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = selectedPreset.accentColor;
    ctx.stroke();

    // Inner White Base Circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, mascotRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    // Draw Saltie Mascot inside frame
    const customHeroImg = getImage('hero');
    if (customHeroImg) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = customHeroImg;
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, mascotRadius, 0, Math.PI * 2);
        ctx.clip();

        // Calculate aspect ratio fill to cover the entire circle frame without distortion or gaps
        const imgAspect = img.width / img.height;
        let drawW = mascotRadius * 2;
        let drawH = mascotRadius * 2;
        let drawX = centerX - mascotRadius;
        let drawY = centerY - mascotRadius;

        if (imgAspect > 1) {
          drawW = mascotRadius * 2 * imgAspect;
          drawX = centerX - drawW / 2;
        } else if (imgAspect < 1) {
          drawH = (mascotRadius * 2) / imgAspect;
          drawY = centerY - drawH / 2;
        }

        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
        drawTextOverlays();
      };
    } else {
      // Draw SVG/Vector Mascot Face & Wool
      ctx.save();
      // Fluffy wool top
      ctx.fillStyle = '#FCFAF7';
      ctx.beginPath();
      ctx.arc(centerX, centerY - mascotRadius * 0.35, mascotRadius * 0.7, 0, Math.PI * 2);
      ctx.fill();

      // Sheep Head
      ctx.beginPath();
      ctx.arc(centerX, centerY, mascotRadius * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = '#F8F5EE';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#8C6044';
      ctx.stroke();

      // Ear Tag #01
      ctx.fillStyle = '#E0A843';
      ctx.fillRect(centerX - mascotRadius * 0.6, centerY - mascotRadius * 0.4, mascotRadius * 0.25, mascotRadius * 0.3);
      ctx.fillStyle = '#261C14';
      ctx.font = `bold ${mascotRadius * 0.12}px monospace`;
      ctx.fillText('01', centerX - mascotRadius * 0.55, centerY - mascotRadius * 0.2);

      // Amber Eyes
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(centerX - mascotRadius * 0.22, centerY - mascotRadius * 0.05, mascotRadius * 0.12, 0, Math.PI * 2);
      ctx.arc(centerX + mascotRadius * 0.22, centerY - mascotRadius * 0.05, mascotRadius * 0.12, 0, Math.PI * 2);
      ctx.fill();

      // Eye pupil sparkles
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(centerX - mascotRadius * 0.25, centerY - mascotRadius * 0.08, mascotRadius * 0.05, 0, Math.PI * 2);
      ctx.arc(centerX + mascotRadius * 0.19, centerY - mascotRadius * 0.08, mascotRadius * 0.05, 0, Math.PI * 2);
      ctx.fill();

      // Smile
      ctx.fillStyle = '#F43F5E';
      ctx.font = `bold ${mascotRadius * 0.25}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('ω', centerX, centerY + mascotRadius * 0.25);

      ctx.restore();
      drawTextOverlays();
    }

    // Helper to draw text overlays
    function drawTextOverlays() {
      // 4. Date & Calendar Overlay
      if (showDateOverlay) {
        ctx.save();
        ctx.fillStyle = selectedPreset.textColor;
        ctx.textAlign = 'center';
        ctx.font = `bold ${width * 0.06}px Georgia, serif`;
        const now = new Date();
        const dateStr = `${now.getFullYear()} · ${(now.getMonth() + 1).toString().padStart(2, '0')} · ${now.getDate().toString().padStart(2, '0')}`;
        ctx.fillText(dateStr, width / 2, height * 0.12);

        ctx.font = `${width * 0.025}px sans-serif`;
        ctx.fillText('NINXIA YANCHI · FOUR SEASONS PASTURE', width / 2, height * 0.15);
        ctx.restore();
      }

      // 5. Quote Text Overlay
      if (customQuote) {
        ctx.save();
        ctx.fillStyle = selectedPreset.textColor;
        ctx.textAlign = 'center';
        ctx.font = `bold ${width * 0.038}px sans-serif`;

        const quoteY = deviceFormat === 'desktop' ? height * 0.82 : height * 0.72;

        // Quote Box Glassmorphism
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        const boxW = width * 0.8;
        const boxH = height * 0.08;
        ctx.roundRect(width / 2 - boxW / 2, quoteY - boxH / 1.5, boxW, boxH, 24);
        ctx.fill();

        ctx.fillStyle = selectedPreset.textColor;
        ctx.fillText(customQuote, width / 2, quoteY);
        ctx.restore();
      }

      // 6. Watermark Tag Overlay
      if (showWatermark) {
        ctx.save();
        ctx.fillStyle = selectedPreset.accentColor;
        ctx.textAlign = 'center';
        ctx.font = `bold ${width * 0.022}px monospace`;
        ctx.fillText('《盐可儿》官方四季壁纸 · #01 GEOGRAPHICAL GI', width / 2, height * 0.94);
        ctx.restore();
      }
    }

  }, [selectedPreset, deviceFormat, customQuote, showDateOverlay, showWatermark, mascotScale, getImage]);

  return (
    <section id="wallpaper-generator" className="py-20 bg-gradient-to-b from-[#F6F2EB] via-[#FCFAF7] to-[#F6F2EB] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0A843]/15 text-[#8C6044] text-xs font-serif font-bold mb-4 border border-[#E0A843]/30">
            <Wand2 className="w-4 h-4 text-[#E0A843]" />
            <span>AI 壁纸生成工坊 · 专属四季盛景</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            一键智能生成「盐可儿」手机/桌面高精壁纸
          </h2>
          <p className="mt-3 text-sm text-[#6B5C4D] leading-relaxed">
            选择四季牧场主题色彩，搭配个性化治愈祝福金句与手机日历，一键导出超高清原画壁纸。
          </p>
        </div>

        {/* Generator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Customization Controls */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] shadow-xl space-y-6">
            
            {/* 1. Device Format Selector */}
            <div>
              <label className="text-xs font-serif font-bold text-[#8C6044] tracking-widest uppercase block mb-3">
                1. 选择设备壁纸尺寸
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => { sounds.playPop(); setDeviceFormat('mobile'); }}
                  className={`p-3 rounded-2xl border-2 flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    deviceFormat === 'mobile'
                      ? 'bg-[#8C6044] text-white border-[#8C6044] shadow-md'
                      : 'bg-[#F6F2EB] text-[#6B5C4D] border-[#E8E1D5] hover:border-[#8C6044]/40'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-[#E0A843]" />
                  <span>📱 手机竖屏 (9:16)</span>
                </button>

                <button
                  onClick={() => { sounds.playPop(); setDeviceFormat('desktop'); }}
                  className={`p-3 rounded-2xl border-2 flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    deviceFormat === 'desktop'
                      ? 'bg-[#8C6044] text-white border-[#8C6044] shadow-md'
                      : 'bg-[#F6F2EB] text-[#6B5C4D] border-[#E8E1D5] hover:border-[#8C6044]/40'
                  }`}
                >
                  <Monitor className="w-4 h-4 text-[#E0A843]" />
                  <span>💻 电脑桌面 (16:9)</span>
                </button>

                <button
                  onClick={() => { sounds.playPop(); setDeviceFormat('watch'); }}
                  className={`p-3 rounded-2xl border-2 flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    deviceFormat === 'watch'
                      ? 'bg-[#8C6044] text-white border-[#8C6044] shadow-md'
                      : 'bg-[#F6F2EB] text-[#6B5C4D] border-[#E8E1D5] hover:border-[#8C6044]/40'
                  }`}
                >
                  <Phone className="w-4 h-4 text-[#E0A843]" />
                  <span>⌚ 正方形 (1:1)</span>
                </button>
              </div>
            </div>

            {/* 2. Four Seasons Pasture Style Presets */}
            <div>
              <label className="text-xs font-serif font-bold text-[#8C6044] tracking-widest uppercase block mb-3">
                2. 选择四季牧场氛围主题
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WALLPAPER_PRESETS.map((preset) => {
                  const isSelected = selectedPreset.id === preset.id;
                  return (
                    <div
                      key={preset.id}
                      onClick={() => handleSelectPreset(preset)}
                      className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#FCFAF7] border-[#E0A843] shadow-md ring-2 ring-[#E0A843]/30'
                          : 'bg-[#F6F2EB] border-[#E8E1D5] hover:border-[#E0A843]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl shadow-xs border border-white/40 shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${preset.bgGradient[0]}, ${preset.bgGradient[1]})`,
                          }}
                        />
                        <div className="text-left">
                          <h4 className="font-serif font-bold text-xs text-[#3D3228]">
                            {preset.name}
                          </h4>
                          <p className="text-[10px] text-[#6B5C4D] line-clamp-1 mt-0.5">
                            {preset.description}
                          </p>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#E0A843] shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Mascot Character Size / Scale Adjustment */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-serif font-bold text-[#8C6044] tracking-widest uppercase flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-[#E0A843]" />
                  <span>3. 调节羊羊立绘主体尺寸大小</span>
                </label>
                <span className="text-xs font-mono font-bold text-[#8C6044]">
                  {Math.round(mascotScale * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.8"
                step="0.05"
                value={mascotScale}
                onChange={(e) => setMascotScale(parseFloat(e.target.value))}
                className="w-full accent-[#8C6044] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#6B5C4D] mt-1">
                <span>50% (精致小巧)</span>
                <span>100% (标准尺寸)</span>
                <span>180% (特写镜头)</span>
              </div>
            </div>

            {/* 4. Custom Quote Input */}
            <div>
              <label className="text-xs font-serif font-bold text-[#8C6044] tracking-widest uppercase block mb-2 flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-[#E0A843]" />
                <span>4. 自定义治愈金句文案</span>
              </label>
              <input
                type="text"
                value={customQuote}
                onChange={(e) => setCustomQuote(e.target.value)}
                placeholder="输入您想呈现在壁纸上的祝福标语..."
                className="w-full px-4 py-2.5 bg-[#F6F2EB] border border-[#E8E1D5] rounded-xl text-xs text-[#3D3228] focus:outline-none focus:ring-2 focus:ring-[#E0A843]"
              />
            </div>

            {/* 4. Display Toggles */}
            <div className="pt-2 border-t border-[#E8E1D5] flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#3D3228]">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showDateOverlay}
                  onChange={(e) => setShowDateOverlay(e.target.checked)}
                  className="rounded border-[#E8E1D5] text-[#8C6044] focus:ring-[#E0A843]"
                />
                <Calendar className="w-3.5 h-3.5 text-[#E0A843]" />
                <span>显示今日日期与日历水印</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showWatermark}
                  onChange={(e) => setShowWatermark(e.target.checked)}
                  className="rounded border-[#E8E1D5] text-[#8C6044] focus:ring-[#E0A843]"
                />
                <Sparkles className="w-3.5 h-3.5 text-[#E0A843]" />
                <span>显示地理标志正品标签 (#01)</span>
              </label>
            </div>

            {/* 5. AI Prompt Generator Trigger */}
            <div className="bg-[#E0A843]/10 border border-[#E0A843]/30 rounded-2xl p-4 text-left space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-serif font-bold text-[#8C6044] flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5 text-[#E0A843]" />
                  <span>AI 智能提示词增幅器</span>
                </span>
                <button
                  onClick={handleAIEnhance}
                  disabled={isGeneratingAI}
                  className="px-3 py-1 bg-[#8C6044] hover:bg-[#724B33] text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingAI ? 'AI 渲染中...' : '一键 AI 调优'}</span>
                </button>
              </div>
              <p className="text-[11px] text-[#6B5C4D]">
                [AI Prompt]: 盐可儿在{selectedPreset.name}氛围中，柔和光影，高清细腻全屏渲染。
              </p>
            </div>

          </div>

          {/* Right Column: Live Wallpaper Preview Stage & Download */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
            
            {/* Phone/Desktop Mockup Frame */}
            <div className={`relative bg-[#261C14] rounded-[36px] p-4 shadow-2xl border-4 border-[#3D3228] transition-all ${
              deviceFormat === 'desktop' ? 'w-full aspect-[16/10]' : deviceFormat === 'watch' ? 'w-72 aspect-square' : 'w-72 sm:w-80 aspect-[9/18]'
            }`}>
              
              {/* Speaker notch for phone */}
              {deviceFormat === 'mobile' && (
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30"></div>
              )}

              {/* Wallpaper Canvas Container */}
              <div className="w-full h-full rounded-[28px] overflow-hidden relative shadow-inner bg-black flex items-center justify-center">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full object-cover rounded-[28px]"
                />
              </div>

            </div>

            {/* Action Download Buttons */}
            <div className="w-full max-w-sm flex flex-col gap-2">
              <button
                onClick={handleDownloadWallpaper}
                className="w-full py-3.5 bg-gradient-to-r from-[#8C6044] via-[#A8795A] to-[#8C6044] hover:opacity-95 text-white font-serif font-bold text-sm rounded-2xl shadow-lg border border-[#E0A843] flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:scale-[1.02]"
              >
                <Download className="w-4 h-4 text-[#E0A843]" />
                <span>免费下载超高清原图壁纸 (.PNG)</span>
              </button>

              <p className="text-[11px] text-[#6B5C4D] text-center">
                💡 导出的壁纸支持适配 iOS, Android, macOS 及 Windows 高清显示屏
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
