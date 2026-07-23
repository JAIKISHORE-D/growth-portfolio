import './globals.css';
import profile from '@/data/profile.json';

export const metadata = {
  metadataBase: new URL('https://growth-builder-5.preview.emergentagent.com'),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  keywords: [
    'Product Manager', 'Product Management', 'Growth', 'Product Analytics',
    'SQL', 'Power BI', 'A/B Testing', 'Jai Kishore', 'Portfolio',
    'FinTech', 'Product Strategy', 'Growth Analytics'
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
    type: 'website',
    locale: 'en_IN',
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    email: profile.email,
    telephone: profile.phone,
    address: { '@type': 'PostalAddress', addressLocality: profile.location },
    sameAs: [profile.social.linkedin, profile.social.github, profile.social.twitter].filter(Boolean),
    alumniOf: profile.education?.map(e => ({ '@type': 'CollegeOrUniversity', name: e.institution })) || [],
    description: profile.summary || profile.tagline,
  };

  return (
    <html lang="en" className="dark">
      <body className="bg-[#080808] text-white antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded-md">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
