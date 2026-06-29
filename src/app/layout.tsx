import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Oliver Chen | Systems Engineering Portfolio',
  description: 'Portfolio for systems engineering, liquid-cooling control, and distributed systems work.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="selection:bg-[#2563EB] selection:text-white">{children}</body>
    </html>
  );
}
