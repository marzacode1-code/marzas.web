import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'], variable: '--font-display', display: 'swap' });
const sans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

const titulo = 'Marzas Labs — Digital Solutions';
const resumen = 'Construimos el software que impulsa tu negocio: CRMs, páginas web, apps, bots y automatizaciones a la medida.';

export const metadata: Metadata = {
  metadataBase: new URL('https://marzaslab.com'),
  title: titulo,
  description: 'Marzas Labs — Digital Solutions. Ingeniería de software a medida: CRMs, páginas web, aplicaciones y productos SaaS.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  verification: { google: '7SJHXs--xzIgHFu6xvu-oBIYh0__-dv8P11rfBwNoR4' },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    siteName: 'Marzas Labs',
    url: 'https://marzaslab.com/',
    title: titulo,
    description: resumen,
    images: [{ url: 'https://marzaslab.com/assets/og.jpg', width: 1200, height: 630 }],
    locale: 'es_CO',
  },
  twitter: { card: 'summary_large_image', title: titulo, description: resumen, images: ['https://marzaslab.com/assets/og.jpg'] },
};

export const viewport: Viewport = { themeColor: '#0B0B0D' };

/* Clases de movimiento antes de pintar; si el motor no arranca, se quitan y la página queda estática. */
const antesDePintar = `(function(r){if(matchMedia('(prefers-reduced-motion: no-preference)').matches){r.classList.add('anim');if(matchMedia('(min-width: 1024px)').matches)r.classList.add('ancho');setTimeout(function(){if(!window.__marzasMotor)r.classList.remove('anim','ancho')},4000)}})(document.documentElement);`;

const pixel = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1580952383336169');fbq('track','PageView');`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // las variables de fuente van en <html> porque :root las usa; el script de <head> le agrega clases antes de hidratar
    <html lang="es" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: antesDePintar }} />
      </head>
      <body>
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">{pixel}</Script>
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=1580952383336169&ev=PageView&noscript=1" />
        </noscript>
        {/* End Meta Pixel Code */}
        {children}
      </body>
    </html>
  );
}
