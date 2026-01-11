import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pureingo - Pure • Fresh • Everyday',
  description: 'Your trusted partner for fresh groceries and daily needs. Quality products delivered to your doorstep.',
  keywords: 'groceries, fresh vegetables, fruits, dairy, household essentials, online grocery India',
  openGraph: {
    title: 'Pureingo - Pure • Fresh • Everyday',
    description: 'Your trusted partner for fresh groceries and daily needs.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
