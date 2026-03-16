import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/providers/Providers';
import { CommandPalette } from '@/components/ui/CommandPalette';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bharat-Insight | AI-Driven Analytics Platform',
  description: 'Unlock the power of Indian public data with real-time grid virtualization, multi-tenant architecture, and streaming Gemini AI reasoning. Built with Next.js, TypeScript, and modern web technologies.',
  keywords: ['analytics', 'India', 'data', 'AI', 'Gemini', 'dashboard', 'government'],
  authors: [{ name: 'Bharat-Insight Team' }],
  openGraph: {
    title: 'Bharat-Insight | AI-Driven Analytics Platform',
    description: 'Real-time analytics for Indian public data with Gemini AI insights.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground dark`}>
        <Providers>
          {children}
          <CommandPalette />
        </Providers>
      </body>
    </html>
  );
}
