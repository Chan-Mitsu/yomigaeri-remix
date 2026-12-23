import { useState } from 'react';
import { DiagonalBeamDivider } from './components/DiagonalBeamDivider';
import { HeroSection } from './components/HeroSection';
import { VideoSection } from './components/VideoSection';
import {
  AboutSection,
  HighlightsSection,
  MakingSection,
  ParticipationSection,
  SiteFooter,
} from './components/ContentSections';
import { NAVIGATION_ITEMS, PROJECT_META, type VideoTabId } from './data/project';

export default function App() {
  const [activeTab, setActiveTab] = useState<VideoTabId>('cm');
  const [openVideoId, setOpenVideoId] = useState<VideoTabId | null>(null);

  const handlePlayCmFromHero = () => {
    setActiveTab('cm');
    setOpenVideoId('cm');
    const videoEl = document.getElementById('videos');
    if (videoEl) {
      videoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTab = (tab: VideoTabId) => {
    setActiveTab(tab);
    // タブを切り替えた際、開いていた動画は閉じて意図しない読み込み・再生残りを防ぐ
    setOpenVideoId(null);
  };

  return (
    <div className="min-h-screen bg-[#07070A] text-[#F5F5F5] flex flex-col overflow-x-clip">
      {/* 1行・簡潔なヘッダー（モバイル高さ56px、3ゾーン構成） */}
      <header className="fixed top-0 inset-x-0 z-40 h-14 bg-[#07070A]/88 backdrop-blur-sm border-b border-[#F5F5F5]/12">
        <div className="w-full max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-serif font-black text-lg tracking-[0.08em] text-[#F5F5F5] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            {PROJECT_META.brandName}
          </a>

          <nav
            aria-label="ページ内ナビゲーション"
            className="hidden md:flex items-center gap-6 text-sm font-bold text-[#F5F5F5]/80"
          >
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#F5F5F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#videos"
            className="min-h-[44px] px-4 inline-flex items-center justify-center text-xs sm:text-sm font-black tracking-wide text-[#F5F5F5] bg-[#1E5BFF]/20 hover:bg-[#E5242A]/80 border border-[#1E5BFF]/70 hover:border-[#E5242A] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            動画を観る
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. ファーストビュー */}
        <HeroSection onPlayCm={handlePlayCmFromHero} />

        <DiagonalBeamDivider variant="blue-to-red" />

        {/* 2. 動画セクション */}
        <VideoSection
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          openVideoId={openVideoId}
          onOpenVideo={(tab) => setOpenVideoId(tab)}
          onCloseVideo={() => setOpenVideoId(null)}
        />

        <DiagonalBeamDivider variant="red-to-blue" />

        {/* 3. よみがえりとは */}
        <AboutSection />

        <DiagonalBeamDivider variant="blue-to-red" />

        {/* 4. この曲ができるまで */}
        <MakingSection />

        <DiagonalBeamDivider variant="red-to-blue" />

        {/* 5. 聴きどころ */}
        <HighlightsSection />

        <DiagonalBeamDivider variant="blue-to-red" />

        {/* 6. 参加と応援（イベント情報・クレジット含む） */}
        <ParticipationSection />
      </main>

      {/* 7. フッター */}
      <SiteFooter />
    </div>
  );
}
