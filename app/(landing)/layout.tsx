import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Zalo Button */}
        <a
          href="https://zalo.me/0989626516"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-blue-500 text-white rounded-full 
                   flex items-center justify-center shadow-lg 
                   hover:scale-110 transition-transform animate-bounce"
        >
          <svg className="w-8 h-8" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 4C12.96 4 4 11.96 4 22c0 5.52 2.68 10.44 6.88 13.6l-2.12 7.88 8.28-4.32C19.28 39.72 21.56 40 24 40c11.04 0 20-7.96 20-18S35.04 4 24 4z"/>
          </svg>
        </a>

        {/* Phone Button */}
        <a
          href="tel:0989626516"
          className="w-14 h-14 bg-ht-red text-white rounded-full 
                   flex items-center justify-center shadow-lg 
                   hover:scale-110 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </>
  );
}
