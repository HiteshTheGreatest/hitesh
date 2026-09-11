import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata = {
  title: 'Hitesh',
  description: 'Software Developer',
  applicationName: 'Hitesh',
};

export const viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f5' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
