import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Daraz Lite - E-commerce Platform',
  description: 'A modern e-commerce platform built with Next.js and NestJS',
  keywords: ['ecommerce', 'shopping', 'nextjs', 'nestjs'],
  authors: [{ name: 'Daraz Lite Team' }],
  creator: 'Daraz Lite',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-background">
          {children}
        </main>
      </body>
    </html>
  );
}
