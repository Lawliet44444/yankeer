import React from 'react';

interface SaltieArtworkPhotoProps {
  className?: string;
  variant?: 'hero' | 'card' | 'avatar' | 'full';
  showBadge?: boolean;
}

export const SaltieArtworkPhoto: React.FC<SaltieArtworkPhotoProps> = ({
  className = '',
  variant = 'hero',
  showBadge = true,
}) => {
  return (
    <div className={`relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#3D3228] bg-[#6B8E23] select-none ${className}`}>
      
      {/* SVG High-Fidelity Pixel Artwork Rendering of Saltie */}
      <svg
        viewBox="0 0 500 500"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full object-cover block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Meadow Background Pattern */}
          <pattern id="pixel-grass" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#6B8E23" />
            <rect x="2" y="4" width="4" height="4" fill="#5D7E1D" opacity="0.6" />
            <rect x="12" y="14" width="4" height="4" fill="#7A9E2A" opacity="0.8" />
            <rect x="16" y="2" width="2" height="6" fill="#527018" opacity="0.5" />
          </pattern>

          {/* Eye Gradient */}
          <linearGradient id="amber-eye-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8C6044" />
            <stop offset="45%" stopColor="#D97706" />
            <stop offset="85%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>

          {/* Ear Tag Gradient */}
          <linearGradient id="tag-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Sweater Gradient */}
          <linearGradient id="sweater-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8C6044" />
            <stop offset="100%" stopColor="#6B4830" />
          </linearGradient>
        </defs>

        {/* 1. Meadow Grassland Canvas Background */}
        <rect width="500" height="500" fill="url(#pixel-grass)" />

        {/* Pixel Grass Tufts */}
        <g fill="#527018" opacity="0.7">
          <rect x="40" y="80" width="8" height="24" />
          <rect x="32" y="88" width="8" height="16" />
          <rect x="440" y="120" width="8" height="20" />
          <rect x="448" y="128" width="8" height="12" />
          <rect x="60" y="420" width="12" height="30" />
          <rect x="410" y="440" width="16" height="24" />
        </g>

        {/* Twinkling Golden Stars in Background */}
        <g fill="#FBBF24">
          {/* Top Left Star */}
          <polygon points="90,70 95,85 110,90 95,95 90,110 85,95 70,90 85,85" />
          <rect x="88" y="88" width="4" height="4" fill="#FFF" />

          {/* Top Right Big Star */}
          <polygon points="440,100 447,120 467,127 447,134 440,154 433,134 413,127 433,120" />
          <rect x="437" y="124" width="6" height="6" fill="#FFF" />

          {/* Mid Left Small Sparkle */}
          <polygon points="50,200 53,208 61,211 53,214 50,222 47,214 39,211 47,208" />

          {/* Mid Right Small Sparkle */}
          <polygon points="460,140 462,145 467,147 462,149 460,154 458,149 453,147 458,145" />

          {/* Bottom Right Star */}
          <polygon points="440,430 445,442 457,447 445,452 440,464 435,452 423,447 435,442" fill="#FFF" opacity="0.9" />
        </g>

        {/* 2. Saltie Character Main Body & Outline */}

        {/* Outer Pixel/Black Outline Shadow group */}
        <g stroke="#261C14" strokeWidth="8" strokeLinejoin="miter" strokeLinecap="square">
          
          {/* Feet Hooves */}
          <rect x="200" y="440" width="30" height="20" rx="4" fill="#523B28" />
          <rect x="270" y="440" width="30" height="20" rx="4" fill="#523B28" />

          {/* Sweater Dress */}
          <path d="M 180 250 L 320 250 L 360 430 L 140 430 Z" fill="url(#sweater-grad)" />

          {/* White Wool Body Arms */}
          <circle cx="130" cy="310" r="30" fill="#FFF" />
          <circle cx="370" cy="300" r="30" fill="#FFF" />

          {/* Left Hand Holding Basket */}
          <circle cx="130" cy="270" r="20" fill="#FFF" />

          {/* Knit Scarf Wrap around Neck */}
          <path d="M 160 210 Q 250 250 340 210 Q 350 260 330 270 Q 250 300 170 270 Z" fill="#8C6044" />
          {/* Hanging Scarf Tail */}
          <rect x="270" y="250" width="40" height="90" rx="6" fill="#8C6044" />

          {/* Head & Fluffy Wool Base */}
          <ellipse cx="250" cy="180" rx="140" ry="110" fill="#FFF" />

          {/* Fluffy Curly Wool Clusters */}
          {/* Top Wool Puffs */}
          <circle cx="250" cy="70" r="45" fill="#FFF" />
          <circle cx="190" cy="80" r="40" fill="#FFF" />
          <circle cx="310" cy="80" r="40" fill="#FFF" />
          <circle cx="130" cy="110" r="35" fill="#FFF" />
          <circle cx="370" cy="110" r="35" fill="#FFF" />
          <circle cx="90" cy="160" r="35" fill="#FFF" />
          <circle cx="410" cy="160" r="35" fill="#FFF" />

          {/* Front Center Spiral Forehead Hair */}
          <path d="M 250 100 Q 280 130 250 160 Q 220 140 240 120" fill="#FFF" stroke="#261C14" strokeWidth="6" />

          {/* Ears */}
          {/* Left Ear (Drooping) */}
          <ellipse cx="100" cy="160" rx="35" ry="18" fill="#FFF" transform="rotate(-20 100 160)" />
          {/* Right Ear (Drooping) */}
          <ellipse cx="400" cy="160" rx="35" ry="18" fill="#FFF" transform="rotate(20 400 160)" />

        </g>

        {/* 3. Sweater Mountain Pattern & Details */}
        <g fill="#FFF" opacity="0.95">
          {/* Sweater Hem Zigzag Mountain Pattern */}
          <polygon points="150,420 170,380 190,420 210,380 230,420 250,380 270,420 290,380 310,420 330,380 350,420" />
          {/* Scarf Knit Ribbing Lines */}
          <line x1="280" y1="260" x2="280" y2="330" stroke="#6B4830" strokeWidth="3" />
          <line x1="290" y1="260" x2="290" y2="330" stroke="#6B4830" strokeWidth="3" />
          <line x1="300" y1="260" x2="300" y2="330" stroke="#6B4830" strokeWidth="3" />
        </g>

        {/* 4. Yellow Ear Tag #01 (Attached to Right Ear) */}
        <g transform="translate(60, 160) rotate(-10)">
          {/* Yellow Tag Body */}
          <polygon points="0,0 36,0 36,45 18,55 0,45" fill="url(#tag-grad)" stroke="#261C14" strokeWidth="4" />
          <circle cx="18" cy="10" r="4" fill="#261C14" />
          {/* Number 01 Text */}
          <text x="18" y="38" textAnchor="middle" fill="#261C14" fontFamily="monospace" fontWeight="bold" fontSize="20">
            01
          </text>
        </g>

        {/* Left Ear Crystal Earring */}
        <g transform="translate(415, 175)">
          <circle cx="0" cy="0" r="3" fill="#FBBF24" stroke="#261C14" strokeWidth="2" />
          <polygon points="0,6 6,14 0,22 -6,14" fill="#38BDF8" stroke="#261C14" strokeWidth="2" />
        </g>

        {/* 5. Face Features (Cute Blushing Face, Glistening Amber Eyes) */}

        {/* Soft Pink Blushing Cheeks */}
        <ellipse cx="180" cy="225" rx="20" ry="10" fill="#F43F5E" opacity="0.35" />
        <ellipse cx="320" cy="225" rx="20" ry="10" fill="#F43F5E" opacity="0.35" />
        {/* Cheek Freckles / Blush Lines */}
        <line x1="170" y1="225" x2="190" y2="225" stroke="#E11D48" strokeWidth="2" opacity="0.4" />
        <line x1="310" y1="225" x2="330" y2="225" stroke="#E11D48" strokeWidth="2" opacity="0.4" />

        {/* Brow Sad/Cute Angle Lines */}
        <path d="M 170 170 Q 195 180 210 185" fill="none" stroke="#6B4830" strokeWidth="4" strokeLinecap="round" />
        <path d="M 330 170 Q 305 180 290 185" fill="none" stroke="#6B4830" strokeWidth="4" strokeLinecap="round" />

        {/* Left Eye (Glistening Golden Amber) */}
        <g transform="translate(190, 205)">
          {/* Eye Outline */}
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="#261C14" />
          {/* Amber Iris */}
          <ellipse cx="0" cy="2" rx="18" ry="22" fill="url(#amber-eye-grad)" />
          {/* Pupil */}
          <ellipse cx="0" cy="4" rx="10" ry="14" fill="#261C14" />
          {/* Big Sparkle Highlight */}
          <circle cx="-6" cy="-8" r="7" fill="#FFF" />
          <circle cx="6" cy="8" r="3" fill="#FFF" opacity="0.8" />
        </g>

        {/* Right Eye (Glistening Golden Amber) */}
        <g transform="translate(310, 205)">
          {/* Eye Outline */}
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="#261C14" />
          {/* Amber Iris */}
          <ellipse cx="0" cy="2" rx="18" ry="22" fill="url(#amber-eye-grad)" />
          {/* Pupil */}
          <ellipse cx="0" cy="4" rx="10" ry="14" fill="#261C14" />
          {/* Big Sparkle Highlight */}
          <circle cx="-6" cy="-8" r="7" fill="#FFF" />
          <circle cx="6" cy="8" r="3" fill="#FFF" opacity="0.8" />
        </g>

        {/* Nose & Mouth */}
        <polygon points="250,225 244,233 256,233" fill="#F43F5E" stroke="#261C14" strokeWidth="2" />
        <path d="M 250 233 L 250 240 M 250 240 Q 242 248 238 244 M 250 240 Q 258 248 262 244" fill="none" stroke="#261C14" strokeWidth="3" strokeLinecap="round" />

        {/* 6. Saltie's Woven Herb Basket & Wild Medicinal Flowers */}
        <g transform="translate(30, 240)">
          
          {/* Medicinal Herbs & Flowers Bursting from Basket */}
          {/* Green Fern/Wild Licorice Leaves */}
          <path d="M 60 40 Q 30 10 10 -20" fill="none" stroke="#4ADE80" strokeWidth="5" strokeLinecap="round" />
          <circle cx="10" cy="-20" r="4" fill="#22C55E" />
          <circle cx="25" cy="-5" r="4" fill="#22C55E" />
          <circle cx="40" cy="10" r="4" fill="#22C55E" />

          {/* Purple Clover Blooms */}
          <g transform="translate(85, 10)">
            <circle cx="0" cy="0" r="8" fill="#A855F7" stroke="#261C14" strokeWidth="2" />
            <circle cx="-5" cy="-5" r="6" fill="#C084FC" />
            <circle cx="5" cy="-5" r="6" fill="#C084FC" />
          </g>
          <g transform="translate(105, -5)">
            <circle cx="0" cy="0" r="9" fill="#9333EA" stroke="#261C14" strokeWidth="2" />
            <circle cx="-4" cy="-4" r="6" fill="#E9D5FF" />
          </g>

          {/* Yellow Licorice / Sweet Flower Sprays */}
          <g transform="translate(50, -10)">
            <circle cx="0" cy="0" r="6" fill="#FACC15" stroke="#261C14" strokeWidth="2" />
            <circle cx="8" cy="-8" r="5" fill="#FDE047" stroke="#261C14" strokeWidth="2" />
            <circle cx="-8" cy="-6" r="5" fill="#FDE047" stroke="#261C14" strokeWidth="2" />
            <circle cx="4" cy="-18" r="6" fill="#FACC15" stroke="#261C14" strokeWidth="2" />
          </g>

          {/* Basket Handle */}
          <path d="M 50 70 C 40 -10 130 -10 120 70" fill="none" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
          <path d="M 50 70 C 40 -10 130 -10 120 70" fill="none" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />

          {/* Wicker Basket Body */}
          <path d="M 40 60 L 130 60 C 140 120 120 140 85 140 C 50 140 30 120 40 60 Z" fill="#D97706" stroke="#261C14" strokeWidth="5" />
          
          {/* Basket Woven Grid Texture */}
          <path d="M 50 75 L 120 75 M 45 95 L 125 95 M 52 115 L 118 115" stroke="#92400E" strokeWidth="3" />
          <path d="M 65 60 L 60 135 M 85 60 L 85 140 M 105 60 L 110 135" stroke="#92400E" strokeWidth="3" />
        </g>

      </svg>

      {/* Floating Quality Overlay Tag */}
      {showBadge && (
        <div className="absolute top-4 left-4 bg-[#3D3228]/90 backdrop-blur-md text-[#FCFAF7] border border-[#E0A843] px-3 py-1.5 rounded-full text-xs font-serif font-bold flex items-center gap-1.5 shadow-lg z-10">
          <span className="w-2 h-2 rounded-full bg-[#E0A843] animate-pulse"></span>
          <span>SALTIE 盐可儿 官方原画 (100% 像素细节还原)</span>
        </div>
      )}

      {/* Bottom Tag */}
      {showBadge && (
        <div className="absolute bottom-4 right-4 bg-[#E0A843] text-white text-[11px] font-mono font-bold px-3 py-1 rounded-full shadow-md border border-amber-600">
          #01 GEOGRAPHICAL GI
        </div>
      )}

    </div>
  );
};
