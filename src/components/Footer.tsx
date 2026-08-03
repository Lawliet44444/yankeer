import React from 'react';
import { ArrowUp, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { sounds } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sounds.playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#3D3228] text-[#FCFAF7] py-12 border-t-4 border-[#E0A843]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FCFAF7] border-2 border-[#E0A843] flex items-center justify-center text-xl">
                🐑
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-wider text-white">SALTIE · 盐可儿</span>
                <p className="text-[10px] text-amber-200/80 font-serif tracking-tight">The Pixel Shepherd · 四季牧场</p>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed font-sans max-w-md">
              『盐可儿』是宁夏盐池滩羊地理标志官方拟人化IP吉祥物。来自盐碱滩的自然馈赠，以温柔治愈的3D盲盒手办美学与鲜美精神，陪伴大众走过春、夏、秋、冬。
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-300/90 font-mono">
              <ShieldCheck className="w-4 h-4 text-[#E0A843]" />
              <span>国家地理标志保护产品 #01 (GI Certification)</span>
            </div>
          </div>

          {/* Quick Jump Links */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <h4 className="font-serif font-bold text-amber-200 uppercase tracking-widest mb-3">
              页面快速导航
            </h4>
            <ul className="space-y-1.5 text-stone-300">
              <li><a href="#hero" className="hover:text-amber-200 transition-colors">品牌概念 Hero</a></li>
              <li><a href="#profile" className="hover:text-amber-200 transition-colors">IP 三视图与特征</a></li>
              <li><a href="#expressions" className="hover:text-amber-200 transition-colors">治愈表情包矩阵</a></li>
              <li><a href="#seasons" className="hover:text-amber-200 transition-colors">《四季牧场》流沙展厅</a></li>
              <li><a href="#origin" className="hover:text-amber-200 transition-colors">宁夏盐池地标溯源</a></li>
              <li><a href="#merch" className="hover:text-amber-200 transition-colors">周边文创 & 水壶定制</a></li>
              <li><a href="#visystem" className="hover:text-amber-200 transition-colors">VI 设计规范指南</a></li>
            </ul>
          </div>

          {/* Back to Top & Contact */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <button
              onClick={scrollToTop}
              className="px-4 py-2.5 bg-[#8C6044] hover:bg-[#724B33] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <ArrowUp className="w-4 h-4" />
              <span>返回顶部 (Top)</span>
            </button>

            <div className="text-left md:text-right text-[11px] text-stone-400 mt-6 md:mt-0 space-y-1">
              <p>© 2026 SALTIE 盐可儿 IP BRAND DESIGN. ALL RIGHTS RESERVED.</p>
              <p>设计指导：HXB BRAND COURSE 2026</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-2">
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-[#EBA5A3] fill-[#EBA5A3]" />
            <span>for Ningxia Yanchi Tan Sheep IP Design</span>
          </p>
          <p className="font-serif italic text-amber-200/60">
            “来自盐碱滩的自然馈赠，一口鲜美，温柔相伴。”
          </p>
        </div>

      </div>
    </footer>
  );
};
