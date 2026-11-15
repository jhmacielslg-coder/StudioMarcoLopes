import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Studio Marco Lopes Premium | Personal Trainer em Formosa - GO',
  description:
    'Orientação técnica e segura em Formosa com o Personal Trainer Marco Lopes (CREF 014194/GO). Treinamento personalizado, hipertrofia, emagrecimento, consultoria e programa 60+.',
  openGraph: {
    title: 'Studio Marco Lopes Premium | Personal Trainer em Formosa - GO',
    description:
      'Orientação técnica e segura em Formosa com o Personal Trainer Marco Lopes (CREF 014194/GO). Até 4 alunos por horário e 100% correção postural.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio Marco Lopes Premium | Personal Trainer em Formosa - GO',
    description:
      'Orientação técnica e segura em Formosa com o Personal Trainer Marco Lopes (CREF 014194/GO).',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${inter.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#08080a] text-white antialiased selection:bg-[#e50914] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
