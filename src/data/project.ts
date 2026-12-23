export type VideoTabId = 'cm' | 'track';

export interface VideoEntry {
  readonly id: VideoTabId;
  readonly tabLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly youtubeId: string;
  readonly embedTitle: string;
  readonly corner: 'blue' | 'red';
  readonly playCtaLabel: string;
  readonly closeLabel: string;
  readonly watchOnYoutubeLabel: string;
  readonly fallbackCaption: string;
}

export interface ProcessStep {
  readonly id: string;
  readonly orderLabel: string;
  readonly title: string;
  readonly description: string;
  readonly corner: 'blue' | 'split' | 'red';
}

export interface ListeningHighlight {
  readonly id: string;
  readonly heading: string;
  readonly line1: string;
  readonly line2: string;
  readonly corner: 'blue' | 'split' | 'red';
}

export interface CreditEntry {
  readonly role: string;
  readonly name: string;
  readonly isTodo: boolean;
}

export interface ParticipationAction {
  readonly id: 'youtube_channel' | 'event_info' | 'x_share';
  readonly label: string;
  readonly description: string;
  readonly url: string | null;
  readonly isTodo: boolean;
  readonly disabledNote?: string;
  readonly corner: 'blue' | 'split' | 'red';
}

export const HERO_VISUAL = {
  primarySrc: '/assets/aistudio/____SORA_MUAYTHAI________00a9d7cb.jpg',
  fallbackSrc: '/hero.jpg',
  alt: 'よみがえり SORA MUAYTHAI Remix キービジュアル。左に青、右に赤の対峙する2人のファイターとフェス会場の光',
} as const;

export const PROJECT_META = {
  brandName: 'よみがえり',
  brandEnglish: 'AI REBORN',
  heroKicker: 'よみがえり公式AIテーマソング／さらにAI Cover',
  songTitleMain: 'SORA MUAYTHAI',
  songTitleSub: 'REMIX',
  heroTagline: 'フェス会場の熱量に向けたREMIX',
  heroPrimaryCta: 'プロモーションCMを観る',
  volumeNotice: '音量にご注意ください',
  autoplayNotice: '自動再生は行いません。再生ボタンを押すとプレーヤーを読み込みます。',
  copyright: '© よみがえり実行委員会',
  shareText: 'よみがえり公式AIテーマソング／さらにAI Cover「SORA MUAYTHAI REMIX」フェス会場の熱量に向けたREMIX',
  shareUrl: '',
  shareHashtags: 'よみがえり,SORAMUAYTHAI',
} as const;

export const NAVIGATION_ITEMS = [
  { href: '#videos', label: '動画' },
  { href: '#about', label: '企画' },
  { href: '#making', label: '制作' },
  { href: '#highlights', label: '聴きどころ' },
  { href: '#join', label: '参加' },
] as const;

export const VIDEOS: Readonly<Record<VideoTabId, VideoEntry>> = {
  cm: {
    id: 'cm',
    tabLabel: 'CM',
    title: 'プロモーションCM',
    subtitle: 'フェス会場の熱量を凝縮した告知映像',
    youtubeId: 'wlUkDKObvbU',
    embedTitle: 'よみがえり SORA MUAYTHAI Remix プロモーションCM',
    corner: 'blue',
    playCtaLabel: 'CMプレーヤーを開く',
    closeLabel: '動画を閉じる',
    watchOnYoutubeLabel: 'YouTubeで開く',
    fallbackCaption: '埋め込みが表示できない場合は、下のリンクからYouTubeでご覧ください。',
  },
  track: {
    id: 'track',
    tabLabel: '楽曲',
    title: '楽曲',
    subtitle: 'AIで甦らせ、フェス向けに組み直した本編音源',
    youtubeId: 'NQQJIVG2Er4',
    embedTitle: 'よみがえり SORA MUAYTHAI Remix 楽曲',
    corner: 'red',
    playCtaLabel: '楽曲プレーヤーを開く',
    closeLabel: '動画を閉じる',
    watchOnYoutubeLabel: 'YouTubeで開く',
    fallbackCaption: '埋め込みが表示できない場合は、下のリンクからYouTubeでご覧ください。',
  },
};

export const ABOUT_SECTION = {
  title: 'よみがえりとは',
  lines: [
    'AIでまちづくりを格闘技で甦らせる企画「よみがえり」。',
    'その象徴として掲げる公式AIテーマソングを、さらにAI Coverを経て鳴らし直す。',
    'フェス会場の熱量に向けてAIで組み直したのが、この「SORA MUAYTHAI REMIX」だ。',
  ],
  note: '※ 企画の背景・開催詳細は確定し次第、本ページに反映します。',
} as const;

export const MAKING_STEPS: readonly ProcessStep[] = [
  {
    id: 'theme',
    orderLabel: 'STEP 1',
    title: '公式AIテーマソング',
    description: 'よみがえりの世界観を宿し、AIで甦らせた原点となる楽曲。',
    corner: 'blue',
  },
  {
    id: 'cover',
    orderLabel: 'STEP 2',
    title: 'AI Cover',
    description: '歌声と質感に別の輪郭を与え、熱の立ち上がりを研ぎ澄ます。',
    corner: 'split',
  },
  {
    id: 'remix',
    orderLabel: 'STEP 3',
    title: 'フェス向けRemix',
    description: '会場のスピーカーで身体に響く音圧へ、AIで組み直した完成形。',
    corner: 'red',
  },
];

export const LISTENING_HIGHLIGHTS: readonly ListeningHighlight[] = [
  {
    id: 'low-end',
    heading: '床を震わせる低音',
    line1: 'フェス会場の広い空間を想定し、リズムの土台を厚く組み直した。',
    line2: '音量を上げた瞬間に、胸元へ直に届く推進力を体感できる。',
    corner: 'blue',
  },
  {
    id: 'voice-edge',
    heading: '声に宿る新たな熱',
    line1: 'AI Coverで生まれ変わった声の質感が、伴奏の隙間を鋭く切り裂く。',
    line2: '原曲の気迫を保ちながら、より張り詰めた対峙の空気へ引き寄せる。',
    corner: 'split',
  },
  {
    id: 'contrast',
    heading: '静と動の切り返し',
    line1: '張り詰めた間合いから一気に視界が開ける展開を際立たせた。',
    line2: 'ライトが走るステージ上で、観客の鼓動と重なる高揚を生み出す。',
    corner: 'red',
  },
];

export const EVENT_INFO = {
  title: 'イベント情報',
  eventName: 'TODO: イベント正式名称',
  date: 'TODO: 開催日程（例：202X年XX月XX日）',
  venue: 'TODO: 開催会場・地域',
  note: 'TODO: 入場方法・チケット情報・実在の出場選手・関連団体名は確定後に記載',
} as const;

export const CREDITS: readonly CreditEntry[] = [
  {
    role: '企画',
    name: 'よみがえり実行委員会',
    isTodo: false,
  },
  {
    role: '楽曲タイトル',
    name: 'SORA MUAYTHAI REMIX',
    isTodo: false,
  },
  {
    role: '制作・REMIXクレジット',
    name: 'TODO: アーティスト／AI Cover・Remix担当名',
    isTodo: true,
  },
  {
    role: 'ビジュアル・映像',
    name: 'TODO: ビジュアル／CM制作担当名',
    isTodo: true,
  },
  {
    role: '出演・関係表記',
    name: 'TODO: 確認済みの選手名・団体名のみ記載',
    isTodo: true,
  },
];

export function buildYoutubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`;
}

export function buildYoutubeEmbedUrl(youtubeId: string): string {
  // 自動再生を完全に防ぐため autoplay=0 を明示
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    autoplay: '0',
    playsinline: '1',
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}

export function buildYoutubeThumbUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/hqdefault.jpg`;
}

export function buildXShareUrl(currentUrl: string): string {
  const targetUrl = PROJECT_META.shareUrl || currentUrl;
  const params = new URLSearchParams({
    text: PROJECT_META.shareText,
    hashtags: PROJECT_META.shareHashtags,
  });
  if (targetUrl) {
    params.set('url', targetUrl);
  }
  return `https://twitter.com/intent/tweet?${params.toString()}`;
}

export const PARTICIPATION_ACTIONS: readonly ParticipationAction[] = [
  {
    id: 'youtube_channel',
    label: 'YouTubeチャンネル登録',
    description: 'TODO: 公式YouTubeチャンネルURLを設定してください',
    url: null,
    isTodo: true,
    disabledNote: '準備中（リンク未定）',
    corner: 'blue',
  },
  {
    id: 'event_info',
    label: 'イベント詳細・案内',
    description: 'TODO: イベント特設ページ／チケット案内URLを設定してください',
    url: null,
    isTodo: true,
    disabledNote: '準備中（リンク未定）',
    corner: 'split',
  },
  {
    id: 'x_share',
    label: 'Xでシェアする',
    description: 'このプロモーションページをXに投稿して熱量を広げる',
    url: 'https://twitter.com/intent/tweet',
    isTodo: false,
    corner: 'red',
  },
];

export const OFFICIAL_X_ACCOUNT = {
  label: '公式Xアカウント',
  url: null as string | null,
  todoNote: 'TODO: 公式XアカウントURLを設定してください',
} as const;
