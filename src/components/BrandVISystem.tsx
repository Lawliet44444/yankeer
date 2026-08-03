import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Palette, Copy, Check, Download, Layers, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { COLOR_SWATCHES } from '../data/saltieData';
import { ColorSwatch } from '../types';
import { sounds } from '../utils/audio';

export const BrandVISystem: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (text: string) => {
    sounds.playPop();
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section id="visystem" className="py-16 md:py-24 bg-[#FCFAF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8C6044]/10 text-[#8C6044] mb-3">
            <Palette className="w-3.5 h-3.5 text-[#8C6044]" />
            <span>VISUAL IDENTITY SYSTEM · IP 品牌视觉规范</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            盐可儿 VI 品牌设计指南与规范
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            包含品牌标志 Logo 延伸、标准色彩规范、字体排印与周边应用标准
          </p>
        </div>

        {/* Logo Lockups Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] shadow-sm mb-12">
          <h3 className="font-serif font-bold text-lg text-[#3D3228] mb-6 flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#E0A843]" />
            <span>1. 品牌标志 Logo 设计与延展 (Logo Lockups & Extensions)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Logo 1: Primary Oval Stamp */}
            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5] flex flex-col items-center justify-between text-center min-h-[220px]">
              <div className="w-24 h-28 bg-[#FCFAF7] rounded-t-full rounded-b-2xl border-2 border-[#8C6044] p-2 flex flex-col items-center justify-between shadow-xs">
                <span className="text-3xl mt-1">🐑</span>
                <div className="w-full bg-[#8C6044] text-white text-[9px] font-bold py-1 rounded font-serif">
                  SALTIE
                </div>
              </div>
              <div className="mt-3">
                <h4 className="font-serif font-bold text-sm text-[#3D3228]">主印章标志 (Primary Logo)</h4>
                <p className="text-[11px] text-[#6B5C4D]">用于盲盒包装、宣传画报、周边吊牌</p>
              </div>
            </div>

            {/* Logo 2: Horizontal Lockup */}
            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5] flex flex-col items-center justify-between text-center min-h-[220px]">
              <div className="my-auto flex items-center gap-3 bg-white px-4 py-3 rounded-2xl border border-[#8C6044] shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#F6F2EB] border border-[#E0A843] flex items-center justify-center text-xl">
                  🐑
                </div>
                <div className="text-left">
                  <div className="font-serif font-bold text-base text-[#3D3228]">SALTIE · 盐可儿</div>
                  <div className="text-[9px] text-[#8C6044] font-serif">PIXEL SHEPHERD · 四季牧场</div>
                </div>
              </div>
              <div className="mt-3">
                <h4 className="font-serif font-bold text-sm text-[#3D3228]">横向组合 (Horizontal Lockup)</h4>
                <p className="text-[11px] text-[#6B5C4D]">用于网站 Header、横版海报、联名合作</p>
              </div>
            </div>

            {/* Logo 3: Circular Emblem Badge */}
            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5] flex flex-col items-center justify-between text-center min-h-[220px]">
              <div className="w-24 h-24 rounded-full bg-white border-2 border-[#E0A843] p-1 flex flex-col items-center justify-center text-center shadow-xs">
                <span className="text-xl">🐑</span>
                <span className="text-[8px] font-mono font-bold text-[#8C6044]">SALTIE · 01</span>
                <span className="text-[7px] text-[#8A9A65]">GEOGRAPHICAL</span>
              </div>
              <div className="mt-3">
                <h4 className="font-serif font-bold text-sm text-[#3D3228]">圆形火漆徽章 (Emblem Stamp)</h4>
                <p className="text-[11px] text-[#6B5C4D]">用于封口贴、金属徽章、咖啡杯贴</p>
              </div>
            </div>

          </div>
        </div>

        {/* Color Palette Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] shadow-sm mb-12">
          <h3 className="font-serif font-bold text-lg text-[#3D3228] mb-6 flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#8A9A65]" />
            <span>2. 品牌标准色卡 (Standard Color Palette)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLOR_SWATCHES.map((swatch, idx) => (
              <div key={idx} className="bg-[#FAF7F2] rounded-2xl p-4 border border-[#E8E1D5] flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-14 h-14 rounded-2xl border-2 border-[#E8E1D5] shadow-xs shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  ></div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#3D3228]">{swatch.name}</h4>
                    <p className="text-[11px] text-[#8C6044] font-serif italic">{swatch.pinyin}</p>
                  </div>
                </div>

                <p className="text-xs text-[#5A4D41] bg-white p-2.5 rounded-xl border border-[#E8E1D5] mb-3 leading-relaxed">
                  <span className="font-bold text-[#8C6044]">应用场景：</span>{swatch.usage}
                </p>

                {/* Copyable Codes */}
                <div className="space-y-1 text-[11px] font-mono">
                  <div className="flex items-center justify-between bg-white px-2.5 py-1 rounded border border-[#E8E1D5]">
                    <span className="text-[#6B5C4D]">HEX: {swatch.hex}</span>
                    <button
                      onClick={() => handleCopyCode(swatch.hex)}
                      className="text-[#8C6044] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      {copiedCode === swatch.hex ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="flex items-center justify-between bg-white px-2.5 py-1 rounded border border-[#E8E1D5]">
                    <span className="text-[#6B5C4D]">{swatch.rgb}</span>
                    <button
                      onClick={() => handleCopyCode(swatch.rgb)}
                      className="text-[#8C6044] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      {copiedCode === swatch.rgb ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Download Simulator */}
        <div className="bg-gradient-to-br from-[#FAF7F2] to-[#F6F2EB] rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] text-center max-w-3xl mx-auto">
          <FileText className="w-8 h-8 text-[#8C6044] mx-auto mb-2" />
          <h3 className="text-xl font-serif font-bold text-[#3D3228]">
            下载盐可儿官方 IP 素材包 & VI 品牌设计手册
          </h3>
          <p className="text-xs text-[#6B5C4D] mt-1 mb-4">
            包含 HD 壁纸、表情包贴纸原文件、矢量 LOGO AI/SVG 文件及 3D 模型预览
          </p>

          <button
            onClick={() => {
              sounds.playChime();
              alert('已开始模拟下载 SALTIE_IP_DESIGN_KIT_2026.zip！');
            }}
            className="px-6 py-3 bg-[#8C6044] hover:bg-[#724B33] text-white font-medium rounded-xl shadow-md transition-all inline-flex items-center gap-2 text-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>下载 SALTIE 品牌全套设计资源包 (.ZIP)</span>
          </button>
        </div>

      </div>
    </section>
  );
};
