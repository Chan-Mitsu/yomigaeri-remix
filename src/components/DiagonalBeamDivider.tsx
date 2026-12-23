interface DiagonalBeamDividerProps {
  readonly variant?: 'blue-to-red' | 'red-to-blue';
}

export function DiagonalBeamDivider({
  variant = 'blue-to-red',
}: DiagonalBeamDividerProps) {
  const lineGradient =
    variant === 'blue-to-red'
      ? 'bg-[linear-gradient(90deg,rgba(30,91,255,0.75)_0%,rgba(245,245,245,0.5)_50%,rgba(229,36,42,0.75)_100%)]'
      : 'bg-[linear-gradient(90deg,rgba(229,36,42,0.75)_0%,rgba(245,245,245,0.5)_50%,rgba(30,91,255,0.75)_100%)]';

  const beamGradient =
    variant === 'blue-to-red'
      ? 'bg-[linear-gradient(90deg,transparent_0%,rgba(30,91,255,0.7)_38%,rgba(245,245,245,0.92)_52%,rgba(229,36,42,0.65)_66%,transparent_100%)]'
      : 'bg-[linear-gradient(90deg,transparent_0%,rgba(229,36,42,0.7)_38%,rgba(245,245,245,0.92)_52%,rgba(30,91,255,0.65)_66%,transparent_100%)]';

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-10 sm:h-12 overflow-hidden flex items-center bg-[#07070A]"
    >
      {/* 斜めに配置された静的な光の軸 */}
      <div
        className={`relative w-[112%] -ml-[6%] h-[2px] -rotate-[1.6deg] ${lineGradient}`}
      >
        {/* 1種類のみ・ゆっくり斜めに走る光の筋 */}
        <div
          className={`beam-sweep absolute -top-2 h-[18px] w-44 sm:w-72 blur-[2px] ${beamGradient}`}
        />
      </div>
    </div>
  );
}
