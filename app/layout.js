import './globals.css';

export const metadata = {
  title: 'Graph DB Academy — Học Graph Databases chuẩn Đại học',
  description:
    'Khóa học Graph Databases tiếng Việt miễn phí kèm video hoạt hình 2D và giáo trình chuẩn CMU, Waterloo, ETH Zürich, Stanford.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a0f1e',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
        />
        {/* Google Analytics (GA4) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-W6FNFDZM51" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
                     gtag('js',new Date());gtag('config','G-W6FNFDZM51');`,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <header
          className="sticky top-0 z-50 border-b border-edge bg-bg0/80 backdrop-blur-md"
          style={{ paddingTop: 'env(safe-area-inset-top,0px)' }}
        >
          <div className="wrap flex h-14 items-center justify-between sm:h-16">
            <a href="/" className="flex items-center gap-2.5 font-display text-base font-bold sm:text-lg">
              <img src="/icon.svg" alt="Graph DB Academy logo" width="32" height="32" className="h-8 w-8 rounded-lg" />
              <span className="whitespace-nowrap">Graph DB Academy</span>
            </a>
            <nav className="flex items-center gap-1 text-sm font-semibold text-dim">
              <a href="/" className="hidden whitespace-nowrap rounded-lg px-3 py-2 hover:bg-panel hover:text-ink sm:inline-block">
                Trang chủ
              </a>
              <a href="/#modules" className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-panel hover:text-ink">
                Lộ trình
              </a>
              <a
                href="/learn/"
                className="ml-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-bg0 font-bold grad-bg tap"
              >
                Vào học ngay
              </a>
            </nav>
          </div>
        </header>

        {children}

        <footer
          className="mt-10 border-t border-edge"
          style={{ paddingBottom: 'calc(env(safe-area-inset-bottom,0px) + 40px)' }}
        >
          <div className="wrap py-7 text-center text-sm leading-relaxed text-dim">
            Graph DB Academy · Giáo trình tham chiếu CMU 15-445 · Waterloo CS 848 · ETH Zürich · Stanford CS520 &amp; CS224W · Học miễn phí, tiếng Việt.
          </div>
        </footer>
      </body>
    </html>
  );
}
