import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Moonbuzz Next.js App',
  description: 'Setup for Moonbuzz testing',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
