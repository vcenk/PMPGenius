import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Project management learning | Development shell',
  description:
    'Development shell for an independent exam-preparation platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
