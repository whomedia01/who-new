import React from 'react';
import { Gem, Sparkles } from 'lucide-react';

interface DiamondTextProps {
  text?: string;
  slogan?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
  isDarkBg?: boolean;
}

export const DiamondText: React.FC<DiamondTextProps> = ({
  text = '후미디어',
  slogan = '스마트한 교육과 미디어를 완성하는 전문가 그룹',
  className = '',
  size = 'md',
  showBadge = true,
  isDarkBg = true,
}) => {
  const sizeClasses = {
    sm: 'text-lg sm:text-xl font-black',
    md: 'text-2xl sm:text-3xl font-black',
    lg: 'text-3xl sm:text-5xl font-black',
    xl: 'text-4xl sm:text-6xl lg:text-7xl font-black',
  };

  const gemSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5 sm:w-6 sm:h-6',
    lg: 'w-6 h-6 sm:w-8 sm:h-8',
    xl: 'w-8 h-8 sm:w-10 sm:h-10',
  };

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`}>
      {/* Optional Slogan Badge */}
      {showBadge && (
        <div className="mb-2.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-slate-900/90 via-sky-950/80 to-slate-900/90 border border-sky-300/40 shadow-[0_0_15px_rgba(56,189,248,0.25)] backdrop-blur-md relative overflow-hidden group">
          {/* Shimmer line inside slogan badge */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
          
          <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
          <span className="text-xs sm:text-sm font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-white to-cyan-200">
            {slogan}
          </span>
          <Gem className="w-3.5 h-3.5 text-sky-300 animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
      )}

      {/* Main Diamond Text & Icon Container */}
      <div className="relative inline-flex items-center gap-2 sm:gap-3 group px-3 py-1">
        {/* Diamond Glow Aura Background */}
        <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-sky-300/30 to-indigo-500/20 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />

        {/* Floating Diamond Sparkle 1 */}
        <span className="absolute -top-2 -left-2 text-cyan-300 animate-spin text-xs sm:text-sm pointer-events-none opacity-80" style={{ animationDuration: '8s' }}>
          ✦
        </span>

        {/* Floating Diamond Sparkle 2 */}
        <span className="absolute -bottom-1 -right-2 text-sky-200 animate-ping text-xs sm:text-sm pointer-events-none opacity-60" style={{ animationDuration: '3s' }}>
          ✧
        </span>

        {/* Diamond Gem Icon */}
        <div className="relative flex items-center justify-center p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-white/20 via-sky-400/20 to-blue-600/30 border border-sky-200/50 shadow-[0_0_20px_rgba(56,189,248,0.4)] backdrop-blur-md">
          <Gem className={`${gemSizes[size]} text-cyan-300 drop-shadow-[0_0_10px_rgba(56,189,248,0.8)] animate-pulse`} />
        </div>

        {/* Diamond Shimmer Text */}
        <div className="relative overflow-hidden inline-block">
          <span className={`${sizeClasses[size]} tracking-tight text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-slate-100 via-white via-cyan-200 via-sky-300 to-slate-200 animate-diamond-shimmer drop-shadow-[0_2px_12px_rgba(56,189,248,0.3)]`}>
            {text}
          </span>

          {/* Animated Light Sweep overlay */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-x-full animate-light-sweep pointer-events-none mix-blend-overlay" />
        </div>

        {/* Subtle Diamond Badge Pill */}
        <span className="text-[10px] sm:text-xs font-black tracking-widest px-2 py-0.5 rounded-md bg-sky-500/20 text-cyan-200 border border-sky-400/40 shadow-[0_0_10px_rgba(56,189,248,0.3)] uppercase">
          DIAMOND
        </span>
      </div>
    </div>
  );
};
