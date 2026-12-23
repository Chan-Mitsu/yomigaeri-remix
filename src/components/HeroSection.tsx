import { useState } from 'react';
import { Play } from 'lucide-react';
import { HERO_VISUAL, PROJECT_META } from '../data/project';

interface HeroSectionProps {
  readonly onPlayCm: () => void;
}

export function HeroSection({ onPlayCm }: HeroSectionProps) {
  const [imageStage, setImageStage] = useState<'primary' | 'fallback' | 'none'>(
    'primary',
  );

  const handleImageError = () => {
    setImageStage((prev) => (prev === 'primary' ? 'fallback' : 'none'));
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] sm:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#07070A] pt-16 pb-12"
    >
      {/* 背景：左＝青、右＝赤の基本グラデーション（画像がない場合の土台） */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(115deg,#07122B_0%,#07070A_48%,#2B080A_100%)]"
      />

      {/* 背景キービジュアル（添付画像→/hero.jpg→グラデーションの順でフォールバック） */}
      {imageStage !== 'none' && (
        <img
          src={
            imageStage === 'primary'
              ? HERO_VISUAL.primarySrc
              : HERO_VISUAL.fallbackSrc
          }
          alt={HERO_VISUAL.alt}
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 sm:opacity-70 select-none pointer-events-none"
        />
      )}

      {/* 左に青・右に赤のフェス会場光量レイヤー */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_70%_at_12%_45%,rgba(30,91,255,0.42),transparent_70%),radial-gradient(ellipse_60%_70%_at_88%_45%,rgba(229,36,42,0.42),transparent_70%)]"
      />

      {/* 可読性を確保する暗いスクリム */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_85%_65%_at_50%_50%,rgba(7,7,10,0.78)_0%,rgba(7,7,10,0.46)_65%,rgba(7,7,10,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-t from-[#07070A] via-[#07070A]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 pointer-events-none bg-gradient-to-b from-[#07070A]/85 to-transparent"
      />

      {/* 手前のハーフトーン劇画テクスチャ */}
      <div
        aria-hidden="true"
        className="gekiga-halftone absolute inset-0 opacity-65 pointer-events-none"
      />

      {/* 斜めに走る固定アクセントスラッシュ（左青・右赤） */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute -left-24 top-[22%] w-[70%] h-[2px] -rotate-[18deg] bg-gradient-to-r from-[#1E5BFF]/0 via-[#1E5BFF]/85 to-transparent" />
        <div className="absolute -right-24 bottom-[24%] w-[70%] h-[2px] -rotate-[18deg] bg-gradient-to-l from-[#E5242A]/0 via-[#E5242A]/85 to-transparent" />
      </div>

      {/* メインタイポ＆CTA */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
        {/* 上部の小さな導入コピー */}
        <p className="inline-block font-serif text-xs sm:text-sm md:text-base font-bold tracking-[0.14em] text-[#F5F5F5] px-4 py-1.5 mb-5 sm:mb-7 bg-[#07070A]/75 border border-[#F5F5F5]/20 slash-clip-button">
          {PROJECT_META.heroKicker}
        </p>

        {/* メインタイトル：極太・筆文字風の縁取り（375pxで絶対に切れないclampサイズ） */}
        <h1 className="flex flex-col items-center gap-1 sm:gap-2 mb-5 sm:mb-6">
          <span
            className="block font-serif font-black tracking-tight leading-[1.02] text-[#F5F5F5] -skew-x-6 brush-outline text-[clamp(2.25rem,11.5vw,5.75rem)] break-words max-w-full"
          >
            {PROJECT_META.songTitleMain}
          </span>
          <span
            className="block font-serif font-black tracking-[0.06em] leading-[0.98] text-[#E5242A] -skew-x-6 brush-outline-red text-[clamp(2.75rem,13.5vw,6.25rem)]"
          >
            {PROJECT_META.songTitleSub}
          </span>
        </h1>

        {/* 下部の一行タグライン */}
        <p className="text-base sm:text-xl md:text-2xl font-black tracking-[0.06em] text-[#F5F5F5] bg-[#07070A]/70 px-4 sm:px-6 py-2 mb-8 sm:mb-10 border-t border-b border-[#F5F5F5]/25 max-w-full">
          {PROJECT_META.heroTagline}
        </p>

        {/* 中央のCM再生ボタン（44px以上の大きなタップ領域） */}
        <button
          type="button"
          onClick={onPlayCm}
          className="group relative inline-flex items-center justify-center gap-3 min-h-[54px] sm:min-h-[60px] px-7 sm:px-10 py-3.5 text-base sm:text-lg font-black tracking-[0.06em] text-[#F5F5F5] bg-[#07070A] border-2 border-[#1E5BFF] hover:border-[#E5242A] transition-colors duration-200 cursor-pointer slash-clip-button shadow-[0_0_28px_rgba(30,91,255,0.4)] hover:shadow-[0_0_32px_rgba(229,36,42,0.5)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1E5BFF]/30 via-transparent to-[#E5242A]/35 opacity-85 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          />
          <Play
            className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 fill-[#F5F5F5] text-[#F5F5F5] shrink-0"
            aria-hidden="true"
          />
          <span className="relative z-10 whitespace-nowrap">
            {PROJECT_META.heroPrimaryCta}
          </span>
        </button>

        {/* 音量注意（ファーストビューからもさりげなく視認） */}
        <p className="mt-4 text-xs sm:text-sm text-[#F5F5F5]/80 tracking-wide">
          {PROJECT_META.volumeNotice}
        </p>
      </div>
    </section>
  );
}
