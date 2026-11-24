import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aman Care (አማን ኬር) — Student Health & Counseling Telegram Bot',
  description:
    'Confidential, judgment-free reproductive health education and counseling Telegram bot for secondary and university students in Ethiopia.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
