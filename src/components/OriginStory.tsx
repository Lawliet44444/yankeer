import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Droplets, Leaf, Compass, Sun, MapPin, Check } from 'lucide-react';
import { BASIC_INFO } from '../data/saltieData';

export const OriginStory: React.FC = () => {
  const naturalFactors = [
    {
      title: '天然野草 · 地道风味',
      enTitle: 'Wild Medicinal Herbs',
      icon: <Leaf className="w-5 h-5 text-[#8A9A65]" />,
      description: '盐池草滩生长着野生甘草、苦豆子、刺盐蓬等多种药用牧草，盐可儿最爱吃，赋予羊毛洁白蓬松与羊肉鲜美无膻的自然天姿。',
    },
    {
      title: '优质地下水 · 纯净甘甜',
      enTitle: 'Pure Underground Water',
      icon: <Droplets className="w-5 h-5 text-[#3B82F6]" />,
      description: '浅层地下水富含天然弱碱性矿物质与微量元素，水质甘甜清澈，滋养健康的体魄与清亮治愈的大眼睛。',
    },
    {
      title: '盐碱土壤 · 微量元素丰富',
      enTitle: 'Alkaline Mineral Soil',
      icon: <Sun className="w-5 h-5 text-[#E0A843]" />,
      description: '独特的盐碱滩涂地理环境，拥有日照充足、昼夜温差大的风土特征，成就了大自然的风味馈赠。',
    },
    {
      title: '科学养殖 · 品质可追溯',
      enTitle: 'Digital Traceability #01',
      icon: <ShieldCheck className="w-5 h-5 text-[#8C6044]" />,
      description: '每只盐可儿耳朵上都系有黄色『01号溯源耳标』，象征着严苛的国家地理标志保护产品认证（GI）。',
    },
  ];

  return (
    <section id="origin" className="py-16 md:py-24 bg-[#F6F2EB] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8A9A65]/15 text-[#546436] mb-3">
            <Award className="w-3.5 h-3.5 text-[#8A9A65]" />
            <span>NATIONAL GEOGRAPHICAL INDICATION · 来自盐碱滩的自然馈赠</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            盐池滩羊地标之乡与生态风土
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            为什么宁夏盐池的滩羊如此闻名？探寻盐可儿背后的风物传奇与溯源基因
          </p>
        </div>

        {/* Story Banner Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#E8E1D5] shadow-sm mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: GI Certification Stamp */}
            <div className="lg:col-span-5 flex flex-col items-center text-center p-6 bg-gradient-to-br from-[#FAF7F2] to-[#F6F2EB] rounded-2xl border border-[#E8E1D5] relative overflow-hidden">
              <div className="w-32 h-32 rounded-full border-4 border-[#DC2626] border-dashed p-2 flex flex-col items-center justify-center text-[#DC2626] font-serif shadow-xs my-2 rotate-[-5deg]">
                <span className="text-[10px] font-bold tracking-widest uppercase">国家地理标志</span>
                <span className="text-3xl font-black my-0.5">GI</span>
                <span className="text-[9px]">中国·宁夏盐池滩羊</span>
              </div>

              <h3 className="font-serif font-bold text-lg text-[#3D3228] mt-2">
                01号溯源耳标与GI认证
              </h3>
              <p className="text-xs text-[#8C6044] font-medium mt-1">
                区分槽号 · 防疫记录 · 产地溯源
              </p>

              <div className="mt-4 pt-4 border-t border-[#E8E1D5] w-full text-left text-xs text-[#5A4D41] space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#8A9A65]" />
                  <span>产地归属：宁夏回族自治区盐池县</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#8A9A65]" />
                  <span>品类保护：国家级地理标志保护农产品</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#8A9A65]" />
                  <span>IP授权：盐可儿 SALTIE 官方唯一吉祥物</span>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative Story */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl font-serif font-bold text-[#3D3228]">
                一口鲜美，温柔相伴
              </h3>
              <p className="text-sm text-[#5A4D41] leading-relaxed font-sans">
                盐可儿出生在宁夏盐池的盐碱滩湿地。那里的阳光极度充沛，干燥的清风吹拂着辽阔的野甘草滩。得天独厚的天然地理环境，赋予了盐池滩羊极致高雅的风味特征。
              </p>
              <p className="text-sm text-[#5A4D41] leading-relaxed font-sans">
                在IP角色设计上，团队将这片土地的灵气融入盐可儿的每一处细节中——从模仿卷曲羊绒的3D头顶绒毛，到代表溯源防伪的01号黄色耳标，再到手提的鲜野草花篮。
              </p>

              <div className="p-4 bg-[#8A9A65]/10 rounded-2xl border border-[#8A9A65]/30 flex items-center gap-3">
                <Compass className="w-6 h-6 text-[#8A9A65] shrink-0" />
                <div className="text-xs text-[#546436]">
                  <span className="font-bold block text-sm">“自然的馈赠，时代的文化符号”</span>
                  盐可儿不仅是舌尖鲜美味道的形象代言，更是当代城市人缓解焦虑、寄托温柔治愈情怀的陪伴IP。
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4 Natural Factors Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {naturalFactors.map((factor, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-2xl border border-[#E8E1D5] shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-xl bg-[#F6F2EB] w-fit mb-4">
                  {factor.icon}
                </div>
                <h4 className="font-serif font-bold text-[#3D3228] text-base mb-1">
                  {factor.title}
                </h4>
                <p className="text-xs font-serif italic text-[#8C6044] mb-3">
                  {factor.enTitle}
                </p>
                <p className="text-xs text-[#6B5C4D] leading-relaxed">
                  {factor.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
