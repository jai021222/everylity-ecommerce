import type { Metadata } from 'next';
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
      <body>{children}</body>
    </html>
  );
}
