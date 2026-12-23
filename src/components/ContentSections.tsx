import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Share2,
} from 'lucide-react';
import {
  ABOUT_SECTION,
  buildXShareUrl,
  CREDITS,
  EVENT_INFO,
  LISTENING_HIGHLIGHTS,
  MAKING_STEPS,
  OFFICIAL_X_ACCOUNT,
  PARTICIPATION_ACTIONS,
  PROJECT_META,
} from '../data/project';

function cornerBorderClass(corner: 'blue' | 'split' | 'red'): string {
  if (corner === 'blue') return 'border-[#1E5BFF]/55';
  if (corner === 'red') return 'border-[#E5242A]/55';
  return 'border-[#F5F5F5]/25';
}

function cornerAccentTextClass(corner: 'blue' | 'split' | 'red'): string {
  if (corner === 'blue') return 'text-[#7AA2FF]';
  if (corner === 'red') return 'text-[#FF7478]';
  return 'text-[#F5F5F5]';
}

function cornerTopBarClass(corner: 'blue' | 'split' | 'red'): string {
  if (corner === 'blue') return 'bg-[#1E5BFF]';
  if (corner === 'red') return 'bg-[#E5242A]';
  return 'bg-[linear-gradient(90deg,#1E5BFF_0%,#F5F5F5_50%,#E5242A_100%)]';
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full py-14 sm:py-20 bg-[#07070A] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="gekiga-halftone absolute inset-0 opacity-25 pointer-events-none"
      />
      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 sm:px-6 text-center">
        <h2 className="font-serif font-black text-[clamp(1.6rem,5vw,2.35rem)] tracking-[0.06em] text-[#F5F5F5] mb-8">
          {ABOUT_SECTION.title}
        </h2>

        <div className="relative bg-[#0C0C12] border border-[#F5F5F5]/15 px-5 sm:px-10 py-8 sm:py-10">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,#1E5BFF_0%,#F5F5F5_50%,#E5242A_100%)]"
          />
          <div className="space-y-4 sm:space-y-5 text-[15px] sm:text-lg leading-[1.8] font-medium text-[#F5F5F5]">
            {ABOUT_SECTION.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#F5F5F5]/65">
          {ABOUT_SECTION.note}
        </p>
      </div>
    </section>
  );
}

export function MakingSection() {
  return (
    <section
      id="making"
      className="relative w-full py-14 sm:py-20 bg-[#07070A] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(30,91,255,0.08)_0%,rgba(7,7,10,0)_45%,rgba(7,7,10,0)_55%,rgba(229,36,42,0.08)_100%)]"
      />
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="font-serif font-black text-[clamp(1.6rem,5vw,2.35rem)] tracking-[0.06em] text-[#F5F5F5]">
            この曲ができるまで
          </h2>
        </div>

        {/* 3ステップ：スマホは縦、md以上は横並び */}
        <ol className="flex flex-col md:flex-row items-stretch gap-3 md:gap-4">
          {MAKING_STEPS.map((step, index) => (
            <li
              key={step.id}
              className="flex-1 flex flex-col md:flex-row items-center gap-3 md:gap-4"
            >
              <div
                className={`relative w-full h-full bg-[#0C0C12] border ${cornerBorderClass(step.corner)} px-5 py-6 flex flex-col justify-start`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] ${cornerTopBarClass(step.corner)}`}
                />
                <span
                  className={`text-xs font-bold tracking-[0.18em] mb-2 ${cornerAccentTextClass(step.corner)}`}
                >
                  {step.orderLabel}
                </span>
                <h3 className="font-serif font-black text-xl sm:text-2xl text-[#F5F5F5] leading-snug mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-[#F5F5F5]/85">
                  {step.description}
                </p>
              </div>

              {index < MAKING_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="shrink-0 flex items-center justify-center text-[#F5F5F5]/65"
                >
                  <ArrowDown className="w-5 h-5 md:hidden" />
                  <ArrowRight className="hidden md:block w-6 h-6" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="relative w-full py-14 sm:py-20 bg-[#07070A] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="gekiga-halftone absolute inset-0 opacity-20 pointer-events-none"
      />
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="font-serif font-black text-[clamp(1.6rem,5vw,2.35rem)] tracking-[0.06em] text-[#F5F5F5]">
            聴きどころ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LISTENING_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className={`relative bg-[#0C0C12] border ${cornerBorderClass(item.corner)} px-5 sm:px-6 py-6 sm:py-7`}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] ${cornerTopBarClass(item.corner)}`}
              />
              <h3
                className={`font-serif font-black text-xl sm:text-2xl tracking-[0.04em] mb-4 ${cornerAccentTextClass(item.corner)}`}
              >
                {item.heading}
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#F5F5F5]/90">
                {item.line1}
                <br />
                {item.line2}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ParticipationSection() {
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const shareUrl = buildXShareUrl(currentUrl);

  const handleCopyLink = async () => {
    const target = PROJECT_META.shareUrl || currentUrl;
    if (!target || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="join"
      className="relative w-full py-14 sm:py-20 bg-[#07070A] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_60%_at_0%_100%,rgba(30,91,255,0.16),transparent_70%),radial-gradient(ellipse_55%_60%_at_100%_100%,rgba(229,36,42,0.16),transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* 参加と応援 */}
        <div>
          <div className="text-center mb-8">
            <h2 className="font-serif font-black text-[clamp(1.6rem,5vw,2.35rem)] tracking-[0.06em] text-[#F5F5F5]">
              参加と応援
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {PARTICIPATION_ACTIONS.map((action) => {
              const isShare = action.id === 'x_share';
              const isDisabled = !isShare && (action.isTodo || !action.url);

              return (
                <div
                  key={action.id}
                  className={`relative bg-[#0C0C12] border ${
                    isDisabled
                      ? 'border-[#F5F5F5]/18'
                      : cornerBorderClass(action.corner)
                  } p-5 flex flex-col justify-between gap-5`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] ${
                      isDisabled
                        ? 'bg-[#F5F5F5]/25'
                        : cornerTopBarClass(action.corner)
                    }`}
                  />
                  <div>
                    <h3 className="font-bold text-lg text-[#F5F5F5] mb-2">
                      {action.label}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isDisabled ? 'text-[#F5F5F5]/60' : 'text-[#F5F5F5]/85'
                      }`}
                    >
                      {action.description}
                    </p>
                  </div>

                  {isShare ? (
                    <div className="flex flex-col gap-2.5">
                      <a
                        href={shareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 bg-[#E5242A] hover:bg-[#c81e24] text-[#F5F5F5] font-black text-sm sm:text-base tracking-wide transition-colors duration-200 whitespace-nowrap"
                      >
                        <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{action.label}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 bg-transparent hover:bg-[#F5F5F5]/10 text-[#F5F5F5]/85 border border-[#F5F5F5]/25 font-bold text-xs sm:text-sm transition-colors duration-200 cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>URLをコピーしました</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>ページURLをコピー</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : isDisabled ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 bg-[#14141B] text-[#F5F5F5]/45 border border-dashed border-[#F5F5F5]/25 font-bold text-sm cursor-not-allowed whitespace-nowrap"
                    >
                      {action.disabledNote ?? '準備中（リンク未定）'}
                    </button>
                  ) : (
                    <a
                      href={action.url ?? undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 bg-[#1E5BFF] hover:bg-[#194bd1] text-[#F5F5F5] font-black text-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{action.label}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* 公式Xアカウント行（未定なら無効表示） */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 bg-[#0B0B10] border border-[#F5F5F5]/15">
            <div>
              <p className="font-bold text-sm text-[#F5F5F5]">
                {OFFICIAL_X_ACCOUNT.label}
              </p>
              <p className="text-xs text-[#F5F5F5]/65 mt-0.5">
                {OFFICIAL_X_ACCOUNT.url
                  ? OFFICIAL_X_ACCOUNT.url
                  : OFFICIAL_X_ACCOUNT.todoNote}
              </p>
            </div>
            {OFFICIAL_X_ACCOUNT.url ? (
              <a
                href={OFFICIAL_X_ACCOUNT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-bold text-[#F5F5F5] border border-[#E5242A]/60 hover:border-[#E5242A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>公式Xを見る</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-xs font-bold text-[#F5F5F5]/45 border border-dashed border-[#F5F5F5]/20 bg-[#14141B] whitespace-nowrap shrink-0"
              >
                準備中（リンク未定）
              </span>
            )}
          </div>
        </div>

        {/* イベント情報とクレジット（左右に配置：左＝青系枠、右＝赤系枠） */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#0B0B10] border border-[#1E5BFF]/40 p-5 sm:p-6">
            <h3 className="font-serif font-black text-xl text-[#F5F5F5] pb-3 mb-4 border-b border-[#1E5BFF]/35">
              {EVENT_INFO.title}
            </h3>
            <dl className="space-y-3.5 text-sm">
              <div>
                <dt className="text-xs font-bold text-[#7AA2FF] mb-1">
                  イベント名
                </dt>
                <dd className="text-[#F5F5F5]/75">{EVENT_INFO.eventName}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#7AA2FF] mb-1">
                  開催日程
                </dt>
                <dd className="text-[#F5F5F5]/75">{EVENT_INFO.date}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#7AA2FF] mb-1">会場</dt>
                <dd className="text-[#F5F5F5]/75">{EVENT_INFO.venue}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#7AA2FF] mb-1">
                  ご案内・補足
                </dt>
                <dd className="text-[#F5F5F5]/65 leading-relaxed">
                  {EVENT_INFO.note}
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-[#0B0B10] border border-[#E5242A]/40 p-5 sm:p-6">
            <h3 className="font-serif font-black text-xl text-[#F5F5F5] pb-3 mb-4 border-b border-[#E5242A]/35">
              クレジット
            </h3>
            <dl className="space-y-3.5 text-sm">
              {CREDITS.map((credit) => (
                <div
                  key={credit.role}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4"
                >
                  <dt className="text-xs font-bold text-[#FF7478] shrink-0">
                    {credit.role}
                  </dt>
                  <dd
                    className={`sm:text-right break-words ${
                      credit.isTodo ? 'text-[#F5F5F5]/65' : 'text-[#F5F5F5] font-bold'
                    }`}
                  >
                    {credit.name}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative w-full bg-[#07070A] border-t border-[#F5F5F5]/12 py-12 sm:py-14">
      <div className="w-full max-w-5xl mx-auto px-5 text-center flex flex-col items-center gap-4">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="font-serif font-black text-2xl sm:text-3xl tracking-[0.1em] text-[#F5F5F5] brush-outline-blue">
            {PROJECT_META.brandName}
          </span>
          <span
            aria-hidden="true"
            className="text-lg sm:text-xl font-light text-[#F5F5F5]/45"
          >
            ／
          </span>
          <span className="font-serif font-black text-xl sm:text-2xl tracking-[0.14em] text-[#E5242A]">
            {PROJECT_META.brandEnglish}
          </span>
        </div>

        <p className="text-xs text-[#F5F5F5]/60">{PROJECT_META.copyright}</p>
      </div>
    </footer>
  );
}
