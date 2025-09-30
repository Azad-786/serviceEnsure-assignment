
import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';
import './globals.css';

export const metadata = {
  title: 'CloudPro Hosting Solutions | Cloud & Remote Software Hosting',
  description:
    'Reliable and secure cloud hosting tailored for businesses. Get started with CloudPro Hosting Solutions for fast, scalable, and cost-effective hosting services.',
  keywords:
    'cloud hosting, software hosting, secure hosting, fast hosting, hosting solutions, cloudpro hosting',
  icons: {
    icon: '/assets/img/favicon.png',
  },
  openGraph: {
    title: 'CloudPro Hosting Solutions',
    description:
      'Launch and scale your business with secure and scalable cloud hosting. Trusted by startups and enterprises.',
    url: 'https://cloudprohosting.com',
    siteName: 'CloudPro Hosting',
    images: [
      {
        url: '/assets/img/favicon.png',
        width: 1200,
        height: 630,
        alt: 'CloudPro Hosting Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
