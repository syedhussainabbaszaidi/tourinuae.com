import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import ClientNavigation from '../components/client-navigation';
import TourChatbot from '../components/tour-chatbot';

export const metadata: Metadata = {
  metadataBase: new URL('https://tourinuae.com'),
  title: 'TourInUAE | Dubai Tours',
  description: 'Desert safaris, Abu Dhabi tickets, dhow cruises and city tours across Dubai.',
  icons: { icon: ['/favicon.ico', '/assets/img/logo-icon.svg'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
        <link href="/assets/css/style.css" rel="stylesheet" />
      </head>
      <body>
        <ClientNavigation />
        {children}
        <TourChatbot />
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
