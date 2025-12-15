import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'Smart Checklist PWA',
  description: 'Offline-capable Smart Checklist scanner using local OCR.',
  manifest: '/manifest.json',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: '#1e1e2e',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script src="/libs/tesseract.min.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}
