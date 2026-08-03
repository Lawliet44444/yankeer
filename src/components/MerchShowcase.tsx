import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Sparkles, Tag, Check, Sliders, Layers, Gift, Eye } from 'lucide-react';
import { MERCH_ITEMS } from '../data/saltieData';
import { MerchItem } from '../types';
import { sounds } from '../utils/audio';
import { EditableSheepPhoto } from './EditableSheepPhoto';

export const MerchShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [customTagNum, setCustomTagNum] = useState<string>('01');
  const [customColor, setCustomColor] = useState<string>('#8A9A65');
  const [customSticker, setCustomSticker] = useState<string>('🌸 春日花海');
  const [showCertificateModal, setShowCertificateModal] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: '全部周边 (All Merch)' },
    { id: 'figurine', label: '盲盒与展台 (Figurines)' },
    { id: 'lifestyle', label: '生活用品 (Lifestyle)' },
    { id: 'apparel', label: '服饰公仔 (Plush & Tote)' },
    { id: 'pin', label: '徽章组 (Pins)' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? MERCH_ITEMS
    : MERCH_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section id="merch" className="py-16 md:py-24 bg-[#FCFAF7] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8C6044]/10 text-[#8C6044] mb-3">
            <ShoppingBag className="w-3.5 h-3.5 text-[#8C6044]" />
            <span>SALTIE MERCHANDISE & WORKSHOP · 官方衍生文创展</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            盐可儿周边文创与DIY工作室
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            从限量版高定保温水壶、毛绒公仔，到DIY小木屋工作室展示台
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-[#F6F2EB] p-1.5 rounded-2xl border border-[#E8E1D5] gap-1 max-w-full overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  sounds.playPop();
                  setSelectedCategory(cat.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#8C6044] text-white shadow-xs font-bold'
                    : 'text-[#6B5C4D] hover:text-[#3D3228]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-6 border-2 border-[#E8E1D5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group"
            >
              {/* Hot / Special Badge */}
              {item.isHot && (
                <div className="absolute top-4 right-4 bg-[#E0A843] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1 z-10">
                  <Sparkles className="w-3 h-3" /> 爆款推荐
                </div>
              )}

              {/* Product Visual Box */}
              <EditableSheepPhoto
                imageKey={`merch_${item.id}`}
                className="w-full aspect-[9/16] rounded-2xl mb-4"
                badgeText="📷 替换周边图片"
              >
                <div className="w-full h-full bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5] flex items-center justify-center overflow-hidden group-hover:border-[#8C6044]/40 transition-colors">
                  <div className="text-center p-4">
                    <span className="text-5xl block mb-2">
                      {item.category === 'lifestyle' ? '🍵' : item.category === 'figurine' ? '🪵' : item.category === 'pin' ? '🏷️' : '🧸'}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#8C6044] uppercase tracking-wider block">
                      {item.enName}
                    </span>
                  </div>
                </div>
              </EditableSheepPhoto>

              {/* Product Details */}
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="font-serif font-bold text-[#3D3228] text-lg">
                    {item.name}
                  </h3>
                  <span className="font-serif font-bold text-[#8C6044] text-base whitespace-nowrap ml-2">
                    {item.price}
                  </span>
                </div>

                <p className="text-xs text-[#6B5C4D] leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] bg-[#F6F2EB] text-[#8C6044] px-2 py-0.5 rounded-md border border-[#E8E1D5]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <div className="mt-4 pt-3 border-t border-[#E8E1D5] text-[11px] text-[#5A4D41] space-y-1">
                {item.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A9A65]"></span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Product Customizer Section */}
        <div className="bg-gradient-to-br from-[#FAF7F2] via-white to-[#F6F2EB] rounded-3xl p-6 sm:p-10 border-2 border-[#E0A843]/60 shadow-lg relative overflow-hidden">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E0A843] text-white shadow-xs mb-2">
              <Sliders className="w-3.5 h-3.5" />
              INTERACTIVE CUSTOMIZER · 盐可儿专属守护水壶定制
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#3D3228]">
              定制属于你的 01号守护者保温水壶
            </h3>
            <p className="text-xs text-[#6B5C4D] mt-1">
              自定义选择你的专属耳标编号、瓶身配色与主题印花贴纸
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Live Bottle Preview */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-white rounded-2xl border-2 border-[#E8E1D5] shadow-inner">
              <div className="relative w-40 h-64 rounded-t-full rounded-b-3xl border-4 border-[#3D3228] p-3 flex flex-col items-center justify-between shadow-xl transition-all" style={{ backgroundColor: customColor }}>
                
                {/* Bottle Cap */}
                <div className="w-20 h-8 bg-neutral-200 rounded-t-lg border-2 border-[#3D3228] flex items-center justify-center text-[9px] font-mono font-bold">
                  316 STAINLESS
                </div>

                {/* Leather Tag & Ear Tag Attachment */}
                <div className="absolute top-10 -right-4 bg-[#E0A843] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md border border-amber-600 rotate-[15deg]">
                  #{customTagNum}
                </div>

                {/* Sticker Render */}
                <div className="my-auto bg-white/90 px-3 py-2 rounded-xl text-xs font-serif font-bold text-[#3D3228] border border-[#3D3228] text-center shadow-xs">
                  <span>🐑 SALTIE</span>
                  <div className="text-[10px] text-[#8C6044] mt-0.5">{customSticker}</div>
                </div>

                {/* Bottom Base */}
                <div className="w-full text-center text-[8px] text-white/80 font-mono">
                  GUARDIAN THERMOS · #SALTIE-{customTagNum}
                </div>
              </div>

              <span className="text-xs font-serif font-bold text-[#8C6044] mt-4">
                守护水壶定制预览图 (Live Preview)
              </span>
            </div>

            {/* Right Column: Customization Controls */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Ear Tag Number Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#3D3228] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#E0A843]" />
                  <span>1. 设定专属溯源耳标编号 (Ear-Tag Number):</span>
                </label>
                <div className="flex gap-2">
                  {['01', '08', '88', '99', '520'].map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        sounds.playPop();
                        setCustomTagNum(num);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                        customTagNum === num
                          ? 'bg-[#E0A843] text-white shadow-xs'
                          : 'bg-white text-[#3D3228] border border-[#E8E1D5]'
                      }`}
                    >
                      #{num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Scheme Picker */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#3D3228] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#8A9A65]" />
                  <span>2. 选择水壶喷漆配色 (Bottle Color):</span>
                </label>
                <div className="flex gap-3">
                  {[
                    { color: '#8A9A65', label: '橄榄牧草绿' },
                    { color: '#8C6044', label: '甘草暖棕' },
                    { color: '#E0A843', label: '耳标金黄' },
                    { color: '#5A8BA8', label: '冰雪浅蓝' },
                  ].map((c) => (
                    <button
                      key={c.color}
                      onClick={() => {
                        sounds.playPop();
                        setCustomColor(c.color);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-all cursor-pointer border ${
                        customColor === c.color
                          ? 'border-[#3D3228] ring-2 ring-[#3D3228]/20 font-bold bg-white'
                          : 'border-[#E8E1D5] bg-white/80'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-black/20" style={{ backgroundColor: c.color }}></span>
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sticker Choice */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#3D3228] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E0A843]" />
                  <span>3. 选择主题图案 (Theme Graphic):</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {['🌸 春日花海', '🌊 夏日海风', '🍂 秋日丰收', '❄️ 冬日雪景'].map((stk) => (
                    <button
                      key={stk}
                      onClick={() => {
                        sounds.playPop();
                        setCustomSticker(stk);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
                        customSticker === stk
                          ? 'bg-[#8C6044] text-white font-bold shadow-xs'
                          : 'bg-white text-[#3D3228] border border-[#E8E1D5]'
                      }`}
                    >
                      {stk}
                    </button>
                  ))}
                </div>
              </div>

              {/* Certificate Modal Trigger */}
              <button
                onClick={() => {
                  sounds.playChime();
                  setShowCertificateModal(true);
                }}
                className="w-full py-3 bg-[#3D3228] hover:bg-[#2A221A] text-white text-xs font-serif font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <Gift className="w-4 h-4 text-[#E0A843]" />
                <span>生成《盐可儿 01号定制专属证明书》</span>
              </button>

            </div>

          </div>
        </div>

      </div>

      {/* Certificate Modal Popup */}
      <AnimatePresence>
        {showCertificateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#FCFAF7] rounded-3xl p-6 sm:p-8 max-w-md w-full border-4 border-[#E0A843] shadow-2xl relative text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#E0A843] text-white flex items-center justify-center text-3xl mx-auto mb-3 shadow-md">
                🐑
              </div>

              <div className="text-xs font-mono font-bold text-[#8C6044] uppercase tracking-widest">
                OFFICIAL GUARDIAN CERTIFICATE
              </div>

              <h3 className="text-2xl font-serif font-bold text-[#3D3228] mt-1">
                盐可儿 官方定制证书
              </h3>

              <div className="my-4 p-4 bg-white rounded-2xl border border-[#E8E1D5] text-left text-xs space-y-2">
                <div className="flex justify-between border-b border-[#E8E1D5] pb-1.5">
                  <span className="text-[#6B5C4D]">专属耳标编号:</span>
                  <span className="font-mono font-bold text-[#E0A843]">#{customTagNum}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8E1D5] pb-1.5">
                  <span className="text-[#6B5C4D]">选定主题:</span>
                  <span className="font-bold text-[#8C6044]">{customSticker}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8E1D5] pb-1.5">
                  <span className="text-[#6B5C4D]">认证单位:</span>
                  <span className="font-bold text-[#3D3228]">宁夏盐池滩羊IP运营中心</span>
                </div>
                <p className="text-[11px] text-[#5A4D41] pt-1 italic font-serif">
                  “感谢你对盐可儿的喜爱！愿温润的羊毛与自然的甘香，常伴你的四季左右。”
                </p>
              </div>

              <button
                onClick={() => setShowCertificateModal(false)}
                className="w-full py-2.5 bg-[#8C6044] text-white rounded-xl font-bold text-xs cursor-pointer hover:bg-[#724B33]"
              >
                完成并保存凭证
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
