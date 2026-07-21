import type { Metadata, Viewport } from 'next';
import './globals.css';
import PWA from '../components/PWA';

export const metadata: Metadata = {
  title: 'Curso de Inversiones',
  description: 'De cero a gestor de una firma — el curso del sistema de inversiones, en tu bolsillo.',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Curso Inv.' },
};

export const viewport: Viewport = {
  themeColor: '#0e1116',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body>
        <header className="topbar">
          <a href="/">📈 Curso de Inversiones</a>
        </header>
        <main>{children}</main>
        <PWA />
      </body>
    </html>
  );
}
