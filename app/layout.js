import './globals.css';
import { Plus_Jakarta_Sans, Sora } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const sora = Sora({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export const metadata = {
  title: 'ShopNest Deals — Top Selling Products, Honest Prices',
  description: 'Hand-picked affiliate deals from AliExpress, Amazon and trusted digital stores. Electronics, accessories, fashion, gaming and digital products — updated daily.',
  keywords: ['affiliate deals', 'aliexpress deals', 'amazon deals', 'top selling products', 'digital products'],
  openGraph: {
    title: 'ShopNest Deals — Top Selling Products, Honest Prices',
    description: 'Hand-picked deals from AliExpress, Amazon & digital stores. Updated daily.',
    type: 'website',
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b1020' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
