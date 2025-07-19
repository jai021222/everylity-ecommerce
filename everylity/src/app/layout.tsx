import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/sonner';
import { CookiesProvider } from 'next-client-cookies/server';
import './globals.css';

export const metadata: Metadata = {
  title: 'Everility',
  description: 'An all in one e-commerce platform to fullfill your needs'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CookiesProvider>{children}</CookiesProvider>
        <Toaster position="top-center" theme="light" />
      </body>
    </html>
  );
}
