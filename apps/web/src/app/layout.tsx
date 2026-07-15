import { lightTheme, themeToCssVariables } from '@pmpgenius/design-tokens';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'PMPGenius | Practice project decisions, not memorized answers',
  description:
    'An independent, exam-versioned learning platform that teaches applied project-management decision-making.',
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
