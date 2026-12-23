import { useState } from 'react';
import { ExternalLink, Play, Volume2, X } from 'lucide-react';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeThumbUrl,
  buildYoutubeWatchUrl,
  HERO_VISUAL,
  PROJECT_META,
  type VideoTabId,
  VIDEOS,
} from '../data/project';

interface VideoSectionProps {
  readonly activeTab: VideoTabId;
  readonly onSelectTab: (tab: VideoTabId) => void;
  readonly openVideoId: VideoTabId | null;
  readonly onOpenVideo: (tab: VideoTabId) => void;
  readonly onCloseVideo: () => void;
}

export function VideoSection({
  activeTab,
  onSelectTab,
  openVideoId,
  onOpenVideo,
  onCloseVideo,
}: VideoSectionProps) {
  const [thumbFallback, setThumbFallback] = useState<
    Record<VideoTabId, 'yt' | 'hero' | 'none'>
  >({
    cm: 'yt',
    track: 'yt',
  });
  const [iframeLoaded, setIframeLoaded] = useState<Record<VideoTabId, boolean>>(
    {
      cm: false,
      track: false,
    },
  );

  const currentVideo = VIDEOS[activeTab];
  const isOpen = openVideoId === activeTab;
  const watchUrl = buildYoutubeWatchUrl(currentVideo.youtubeId);
  const embedUrl = buildYoutubeEmbedUrl(currentVideo.youtubeId);
  const currentThumbStage = thumbFallback[activeTab];

  const handleThumbError = (videoId: VideoTabId) => {
    setThumbFallback((prev) => ({
      ...prev,
      [videoId]: prev[videoId] === 'yt' ? 'hero' : 'none',
    }));
  };

  const handleTabChange = (nextTab: VideoTabId) => {
    if (nextTab === activeTab) return;
    setIframeLoaded((prev) => ({ ...prev, [activeTab]: false }));
    onSelectTab(nextTab);
  };

  const handleClose = () => {
    setIframeLoaded((prev) => ({ ...prev, [activeTab]: false }));
    onCloseVideo();
  };

  const isBlue = currentVideo.corner === 'blue';

  return (
    <section
      id="videos"
      className="relative w-full py-14 sm:py-20 bg-[#07070A] overflow-hidden"
    >
      {/* 左＝青、右＝赤の控えめな背景光 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_50%_60%_at_0%_50%,rgba(30,91,255,0.16),transparent_70%),radial-gradient(ellipse_50%_60%_at_100%_50%,rgba(229,36,42,0.16),transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6">
        {/* セクション見出し */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="font-serif font-black text-[clamp(1.65rem,5vw,2.5rem)] tracking-[0.06em] text-[#F5F5F5]">
            映像と楽曲
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#F5F5F5]/80">
            {VIDEOS.cm.title}と{VIDEOS.track.title}を切り替えてご覧ください。
          </p>
        </div>

        {/* タブ切り替え：左＝CM（青）、右＝楽曲（赤） */}
        <div
          role="tablist"
          aria-label="動画切り替え"
          className="grid grid-cols-2 gap-3 max-w-md mx-auto mb-5"
        >
          {(['cm', 'track'] as const).map((tabKey) => {
            const video = VIDEOS[tabKey];
            const selected = activeTab === tabKey;
            const tabBlue = video.corner === 'blue';

            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                id={`tab-${video.id}`}
                aria-selected={selected}
                aria-controls={`panel-${video.id}`}
                onClick={() => handleTabChange(video.id)}
                className={`min-h-[48px] px-4 py-2.5 text-base font-black tracking-[0.12em] transition-colors duration-200 cursor-pointer border whitespace-nowrap ${
                  selected
                    ? tabBlue
                      ? 'bg-[#1E5BFF] text-[#F5F5F5] border-[#1E5BFF] shadow-[0_0_24px_rgba(30,91,255,0.4)]'
                      : 'bg-[#E5242A] text-[#F5F5F5] border-[#E5242A] shadow-[0_0_24px_rgba(229,36,42,0.4)]'
                    : tabBlue
                      ? 'bg-[#0E1018] text-[#F5F5F5]/85 border-[#1E5BFF]/45 hover:border-[#1E5BFF]'
                      : 'bg-[#150E10] text-[#F5F5F5]/85 border-[#E5242A]/45 hover:border-[#E5242A]'
                }`}
              >
                {video.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 音量注意・自動再生なしの明記 */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 text-xs sm:text-sm text-[#F5F5F5]/80 mb-5 text-center">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#F5F5F5]">
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            {PROJECT_META.volumeNotice}
          </span>
          <span className="hidden sm:inline text-[#F5F5F5]/35" aria-hidden="true">
            ·
          </span>
          <span>{PROJECT_META.autoplayNotice}</span>
        </div>

        {/* 動画パネル */}
        <div
          role="tabpanel"
          id={`panel-${currentVideo.id}`}
          aria-labelledby={`tab-${currentVideo.id}`}
          className={`bg-[#0B0B10] border transition-colors duration-200 ${
            isBlue ? 'border-[#1E5BFF]/55' : 'border-[#E5242A]/55'
          }`}
        >
          {/* パネルヘッダー（タイトル＆開いている時は閉じるボタン） */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#F5F5F5]/12">
            <div className="min-w-0">
              <h3 className="font-bold text-base sm:text-lg text-[#F5F5F5] truncate">
                {currentVideo.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F5F5]/75 truncate">
                {currentVideo.subtitle}
              </p>
            </div>
            {isOpen && (
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#F5F5F5] bg-[#16161F] hover:bg-[#232330] border border-[#F5F5F5]/25 transition-colors duration-200 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                {currentVideo.closeLabel}
              </button>
            )}
          </div>

          {/* 16:9 プレーヤー領域（背景は常に黒。白い箱を絶対に残さない） */}
          <div className="relative w-full aspect-video bg-[#07070A] overflow-hidden">
            {isOpen ? (
              <>
                {!iframeLoaded[activeTab] && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center bg-[#07070A] text-[#F5F5F5]/85">
                    <p className="text-sm font-bold">
                      プレーヤーを読み込んでいます…
                    </p>
                    <p className="mt-2 text-xs text-[#F5F5F5]/65">
                      {currentVideo.fallbackCaption}
                    </p>
                  </div>
                )}
                <iframe
                  key={currentVideo.youtubeId}
                  src={embedUrl}
                  title={currentVideo.embedTitle}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  onLoad={() =>
                    setIframeLoaded((prev) => ({ ...prev, [activeTab]: true }))
                  }
                  className="relative z-10 w-full h-full border-0 bg-[#07070A]"
                />
              </>
            ) : (
              <div className="relative w-full h-full">
                {/* 未再生時：iframeを読み込まず、サムネイル＋フォールバックを表示 */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${
                    isBlue
                      ? 'bg-[linear-gradient(135deg,#09193D_0%,#07070A_65%,#1A0C0F_100%)]'
                      : 'bg-[linear-gradient(135deg,#10142A_0%,#07070A_40%,#3B090C_100%)]'
                  }`}
                />
                {currentThumbStage !== 'none' && (
                  <img
                    src={
                      currentThumbStage === 'yt'
                        ? buildYoutubeThumbUrl(currentVideo.youtubeId)
                        : HERO_VISUAL.primarySrc
                    }
                    alt={`${currentVideo.title} サムネイル`}
                    referrerPolicy="no-referrer"
                    onError={() => handleThumbError(activeTab)}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="gekiga-halftone absolute inset-0 opacity-45 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,7,10,0.45)_0%,rgba(7,7,10,0.82)_100%)]"
                />

                {/* 再生ボタン（クリックで初めてiframeを挿入） */}
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-5 text-center">
                  <button
                    type="button"
                    onClick={() => onOpenVideo(activeTab)}
                    className={`group inline-flex flex-col sm:flex-row items-center justify-center gap-3 min-h-[56px] px-7 sm:px-9 py-3.5 text-[#F5F5F5] font-black text-base sm:text-lg tracking-[0.06em] cursor-pointer transition-transform duration-200 hover:scale-[1.02] border-2 ${
                      isBlue
                        ? 'bg-[#07070A]/90 border-[#1E5BFF] shadow-[0_0_28px_rgba(30,91,255,0.48)] hover:bg-[#1E5BFF]'
                        : 'bg-[#07070A]/90 border-[#E5242A] shadow-[0_0_28px_rgba(229,36,42,0.48)] hover:bg-[#E5242A]'
                    }`}
                  >
                    <Play
                      className="w-6 h-6 fill-[#F5F5F5] text-[#F5F5F5] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">
                      {currentVideo.playCtaLabel}
                    </span>
                  </button>
                  <p className="mt-3 text-xs sm:text-sm text-[#F5F5F5]/80 max-w-md">
                    {currentVideo.fallbackCaption}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 動画直下：「YouTubeで開く」テキストリンク */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-4 py-2.5 border-t border-[#F5F5F5]/12 bg-[#07070A]">
            <p className="text-xs text-[#F5F5F5]/70 text-center sm:text-left">
              {isOpen ? currentVideo.fallbackCaption : 'タップで埋め込みプレーヤーを開きます。'}
            </p>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-bold underline underline-offset-4 transition-colors duration-200 whitespace-nowrap shrink-0 ${
                isBlue
                  ? 'text-[#7AA2FF] hover:text-[#F5F5F5]'
                  : 'text-[#FF7478] hover:text-[#F5F5F5]'
              }`}
            >
              <span>{currentVideo.watchOnYoutubeLabel}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
