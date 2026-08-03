import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, Heart, Zap, Utensils, Smile, Volume2 } from 'lucide-react';
import { EXPRESSIONS } from '../data/saltieData';
import { ExpressionItem, DisplayStyleMode } from '../types';
import { sounds } from '../utils/audio';
import { EditableSheepPhoto } from './EditableSheepPhoto';

interface ExpressionMatrixProps {
  styleMode: DisplayStyleMode;
}

export const ExpressionMatrix: React.FC<ExpressionMatrixProps> = ({ styleMode }) => {
  const [selectedExpression, setSelectedExpression] = useState<ExpressionItem>(EXPRESSIONS[0]);

  const getExpressionIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#E0A843]" />;
      case 'Eye': return <Eye className="w-5 h-5 text-[#8A9A65]" />;
      case 'Heart': return <Heart className="w-5 h-5 text-[#EBA5A3]" />;
      case 'Zap': return <Zap className="w-5 h-5 text-[#3B82F6]" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-[#D97706]" />;
      case 'Smile': return <Smile className="w-5 h-5 text-[#A092B7]" />;
      default: return <Sparkles className="w-5 h-5 text-[#E0A843]" />;
    }
  };

  const playExpressionAudio = (expr: ExpressionItem) => {
    setSelectedExpression(expr);
    if (expr.id === 'happy-wink' || expr.id === 'love-wink') {
      sounds.playChime();
    } else if (expr.id === 'curious' || expr.id === 'surprised') {
      sounds.playPop();
    } else if (expr.id === 'munching') {
      sounds.playWaterDrop();
    } else {
      sounds.playSheepBaa();
    }
  };

  return (
    <section id="expressions" className="py-16 md:py-24 bg-[#F6F2EB] border-b border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8C6044]/10 text-[#8C6044] mb-3">
            <Smile className="w-3.5 h-3.5 text-[#8C6044]" />
            <span>EXPRESSION MATRIX · 情感图谱</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D3228] tracking-tight">
            盐可儿的多彩治愈表情包
          </h2>
          <p className="text-sm sm:text-base text-[#6B5C4D] mt-2 font-sans">
            从日常萌动眨眼到干饭香甜瞬间，点击收听语音台词与动态互动
          </p>
        </div>

        {/* Expression Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Active Expression Spotlight Hero Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E8E1D5] shadow-md flex flex-col items-center justify-between text-center relative overflow-hidden">
            
            <div className="w-full flex items-center justify-between border-b border-[#E8E1D5] pb-3 mb-6">
              <span className="text-xs font-serif font-bold text-[#8C6044] uppercase tracking-wider">
                SELECTED EMOTION
              </span>
              <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#8C6044]/10 text-[#8C6044]">
                {selectedExpression.tag}
              </span>
            </div>

            {/* Expression Avatar Display */}
            <div className="my-4 relative">
              <EditableSheepPhoto
                imageKey={`expression_${selectedExpression.id}`}
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 border-[#E0A843] shadow-inner"
                roundedClassName="rounded-full"
                badgeText="📷 可替换表情照片"
              >
                <div
                  className="w-full h-full bg-gradient-to-b from-[#FAF7F2] to-[#F6F2EB] flex items-center justify-center p-4 cursor-pointer"
                  onClick={() => playExpressionAudio(selectedExpression)}
                >
                  {/* Visual Sheep Face Expression */}
                  <div className="relative w-36 h-36 bg-[#F8F5EE] rounded-full border-2 border-[#8C6044] flex flex-col items-center justify-center shadow-xs">
                    {/* Fluffy Curly Top */}
                    <div className="absolute -top-3 w-32 h-10 bg-[#FCFAF7] rounded-full border border-[#E0A843] flex items-center justify-center gap-1 shadow-xs">
                      <span className="text-xs">☁️☁️☁️</span>
                    </div>

                    {/* Ear Tag */}
                    <div className="absolute top-1 left-0 bg-[#E0A843] text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs rotate-[-12deg]">
                      01
                    </div>

                    {/* Expression Eyes Render */}
                    <div className="flex items-center gap-4 mt-2">
                      {selectedExpression.id === 'happy-wink' && (
                        <span className="text-2xl font-bold text-[#8C6044]">😉</span>
                      )}
                      {selectedExpression.id === 'curious' && (
                        <span className="text-2xl font-bold text-[#8C6044]">😮</span>
                      )}
                      {selectedExpression.id === 'shy-blush' && (
                        <span className="text-2xl font-bold text-[#8C6044]">😳</span>
                      )}
                      {selectedExpression.id === 'surprised' && (
                        <span className="text-2xl font-bold text-[#8C6044]">😲</span>
                      )}
                      {selectedExpression.id === 'munching' && (
                        <span className="text-2xl font-bold text-[#8C6044]">😋🌿</span>
                      )}
                      {selectedExpression.id === 'love-wink' && (
                        <span className="text-2xl font-bold text-[#8C6044]">😍</span>
                      )}
                    </div>

                    {/* Mouth */}
                    <div className="text-sm font-bold text-[#8C6044] mt-1">
                      {selectedExpression.id === 'curious' ? 'o' : 'ω'}
                    </div>
                  </div>
                </div>
              </EditableSheepPhoto>
            </div>

            {/* Quote Bubble */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedExpression.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E1D5] mt-2 relative"
              >
                <h3 className="text-lg font-serif font-bold text-[#3D3228] flex items-center justify-center gap-2">
                  <span>{selectedExpression.name}</span>
                  <span className="text-xs font-serif italic text-[#8C6044]">({selectedExpression.enName})</span>
                </h3>
                <p className="text-xs font-serif italic text-[#8C6044] mt-1">
                  “{selectedExpression.quote}”
                </p>
                <p className="text-xs text-[#5A4D41] mt-2 leading-relaxed">
                  {selectedExpression.description}
                </p>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Right: Expressions Grid Selector */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {EXPRESSIONS.map((expr) => {
              const isSelected = selectedExpression.id === expr.id;
              return (
                <motion.button
                  key={expr.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => playExpressionAudio(expr)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-40 ${
                    isSelected
                      ? 'bg-white border-[#8C6044] shadow-md ring-2 ring-[#8C6044]/20'
                      : 'bg-white/80 border-[#E8E1D5] hover:border-[#8C6044]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-[#F6F2EB]">
                      {getExpressionIcon(expr.iconName)}
                    </div>
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#8C6044]/10 text-[#8C6044]">
                      {expr.tag}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif font-bold text-[#3D3228] text-base">
                      {expr.name}
                    </h4>
                    <p className="text-xs font-serif italic text-[#8C6044]">
                      {expr.enName}
                    </p>
                  </div>

                  <p className="text-[11px] text-[#6B5C4D] line-clamp-1">
                    {expr.quote}
                  </p>
                </motion.button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
