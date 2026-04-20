import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const SITE_NAME = 'gakuse.ai';
const DEFAULT_TITLE = 'gakuse.ai - 学生向けAIコミュニティ';
const DEFAULT_DESCRIPTION =
  'gakuse.ai は、AIを武器に「自分の可能性」を広げる学生AIコミュニティ。学生生活・就活・起業まで、AIを活かす力とアントレプレナーシップを育みます。';

function getBaseUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://gakuse.ai';
  try {
    return new URL(raw);
  } catch {
    return new URL('https://gakuse.ai');
  }
}

export const metadata: Metadata = {
  metadataBase: getBaseUrl(),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    '学生',
    'AI',
    'AIコミュニティ',
    '学生コミュニティ',
    '就活',
    '起業',
    '学習',
    'gakuse',
    'gakuse.ai',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: '/',
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/gakuse-ai-logo-new.jpeg',
        alt: 'gakuse.ai - 学生最強AIコミュニティ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/gakuse-ai-logo-new.jpeg'],
  },
  icons: {
    icon: [{ url: '/gakuse-ai-logo-icon.png', type: 'image/png' }],
    shortcut: [{ url: '/gakuse-ai-logo-icon.png', type: 'image/png' }],
    apple: [{ url: '/gakuse-ai-logo-icon.png', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1020' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = getBaseUrl();
  const baseUrlStr = baseUrl.toString().replace(/\/$/, '');

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: baseUrlStr,
    logo: new URL('/gakuse-ai-logo-icon.png', baseUrl).toString(),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'contact@gakuse.ai',
        availableLanguage: ['ja'],
      },
    ],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: baseUrlStr,
    inLanguage: 'ja',
  };

  // BreadcrumbList Schema
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'ホーム',
        item: baseUrlStr,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '実績・活動',
        item: `${baseUrlStr}/#achievements`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'FAQ',
        item: `${baseUrlStr}/#faq`,
      },
    ],
  };

  // FAQ Schema
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'バイトと両立できますか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい、両立可能です。gakuse.aiは週2回のハンズオンとオンラインでの活動が中心のため、バイトとの両立がしやすい設計になっています。多くのメンバーがバイトやアルバイトと並行して参加しています。',
        },
      },
      {
        '@type': 'Question',
        name: 'プログラミング初心者でも大丈夫？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい、大丈夫です。初心者向けのカリキュラムとサポート体制を整えています。LLMやn8n、Difyなどのツールは、プログラミング経験がなくても使えるものが多く、実践を通じて自然にスキルが身につきます。',
        },
      },
      {
        '@type': 'Question',
        name: 'どうすれば収入につながりますか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '企業連携プロジェクトへの参画や、学んだスキルを活かしたフリーランス案件の紹介など、収入につながる機会を提供しています。また、AIツールを使った業務自動化のスキルは、就活や副業にも直結します。',
        },
      },
      {
        '@type': 'Question',
        name: '就活やポートフォリオに使えますか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい、非常に有効です。gakuse.aiでの活動実績やプロジェクトは、就活のポートフォリオとして活用できます。実際に企業連携プロジェクトに参加した経験は、面接でも高く評価されます。',
        },
      },
      {
        '@type': 'Question',
        name: '起業したい人向けですか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい、起業を目指す学生にも最適です。AIツールを使ったプロダクト開発の経験や、企業との連携経験は、起業の準備として非常に有効です。また、同じ志を持つ仲間との出会いも期待できます。',
        },
      },
      {
        '@type': 'Question',
        name: 'オフライン勉強会はどこでやってますか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '渋谷を拠点に週次でオフライン勉強会を開催しています。詳細な場所やスケジュールは、参加後にSlack/Discordで共有されます。オンラインでの参加も可能です。',
        },
      },
      {
        '@type': 'Question',
        name: '1ヶ月無料期間が終わったらどうなりますか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '1ヶ月無料期間終了後は、自動的に月額1,480円（税込）の有料プランに移行します。継続を希望しない場合は、期間終了前に解約手続きを行っていただければ、追加の料金は発生しません。',
        },
      },
    ],
  };

  return (
    <html lang="ja">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
