'use client';

import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { Footer } from './Footer';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isExperienceRoute = pathname?.startsWith('/experience');
  
  if (isExperienceRoute) {
    // Experience routes don't get header/footer
    return <>{children}</>;
  }
  
  // Site routes get header/footer
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16">
        {children}
      </main>
      <Footer />
    </>
  );
}

