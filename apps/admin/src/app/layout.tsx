import { lightTheme, themeToCssVariables } from '@pmpgenius/design-tokens';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'PMPGenius Admin | Content authoring & release',
  description:
    'Internal administration workspace for exam-versioned content authoring, review, and release.',
};

const themeVars = themeToCssVariables(lightTheme) as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={themeVars}>
      <body>{children}</body>
    </html>
  );
}
