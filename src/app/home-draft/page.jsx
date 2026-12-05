export const metadata = {
  title: 'ISARVA ERP — Homepage Design Prototype (Draft)',
  description: 'Unlinked homepage design prototype for internal design review and approval.',
  alternates: {
    canonical: 'https://www.isarvaerp.com/home-draft',
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'ISARVA ERP — Homepage Design Prototype (Draft)',
    description: 'Unlinked homepage design prototype for internal design review and approval.',
    url: 'https://www.isarvaerp.com/home-draft',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP — Homepage Design Prototype',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA ERP — Homepage Design Prototype (Draft)',
    description: 'Unlinked homepage design prototype for internal design review and approval.',
    images: ['/isarva-og.jpg'],
  },
};

export default function HomeDraftPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <iframe
        src="/home-draft/index.html"
        title="ISARVA ERP — Homepage Design Prototype"
        className="w-full h-screen border-0 block"
      />
    </main>
  );
}
