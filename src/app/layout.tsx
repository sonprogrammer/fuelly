import type { Metadata, Viewport } from "next";
import "./globals.css";
import QueryProviderWrapper from './components/QueryProviderWrapper'
import LogoutComponent from './components/LogoutComponent'
import NavbarComponent from './components/NavbarComponent'
import HomeComponent from './components/HomeComponent'
import { Toaster } from 'react-hot-toast'
import KakaoScript from "@/app/components/KakaoScript";



export const metadata: Metadata = {
  title: "Fuelly - 스마트한 식단 관리",
  description: "나에게 딱 맞는 영양 목표와 식단을 추천받으세요.",
  icons: {
    icon: '/favicon.png',
    apple: '/app-icon-180.png'
  },
  openGraph: {
    title: 'Fuelly - 스마트한 식단 관리',
    description: '당신의 건강한 식습관, Fuelly가 함께합니다',
    url: 'https://fuelly-mauve.vercel.app/',
    siteName: 'Fuelly',
    images: [
      {
        url: 'https://fuelly-mauve.vercel.app/fuelly-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Fuelly - AI 식단 관리 서비스 소개'
      }
    ],
    locale: 'ko_KR',
    type: 'website',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Fuelly'
  }
}
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#5bd693" },
    { media: "(prefers-color-scheme: dark)", color: "#242427" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex h-dvh w-full flex-col pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <QueryProviderWrapper>
        <header className="flex-none bg-header pb-7 text-header-foreground">
          <div className="mx-auto grid h-16 max-w-[1080px] grid-cols-[1fr_auto_1fr] items-center px-5">
            <div className="justify-self-start">
              <HomeComponent />
            </div>
            <NavbarComponent position="top" />
            <div className="col-start-3 justify-self-end">
              <LogoutComponent />
            </div>
          </div>
        </header>

        <main className="relative -mt-7 min-h-0 flex-1 overflow-hidden rounded-t-sheet bg-background has-data-hero:bg-header">
            <div className="h-full overflow-y-auto">
                {children}
            </div>

            <div
                id="page-overlay-root"
                className="pointer-events-none absolute inset-0 z-50"
            />
        </main>


        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            style: {
              background: 'var(--foreground)',
              color: 'var(--card)',
              borderRadius: 18,
              padding: '10px 16px',
              fontWeight: 600,
            },
          }}
        />

        <NavbarComponent position="bottom" />
        <KakaoScript />

        </QueryProviderWrapper>
      </body>
    </html>
  );
}
