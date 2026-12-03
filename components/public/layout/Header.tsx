import Link from 'next/link';
import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import Logo from './Logo';

type HeaderProps = {
  logoUrl?: string | null;
  siteName?: string;
};

export default function Header({ logoUrl, siteName }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[4.5rem]">
          <Logo logoUrl={logoUrl} siteName={siteName} />

          <div className="hidden xl:block">
            <Navigation />
          </div>

          <div className="hidden xl:flex items-center gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              Donate Now
            </Link>
          </div>

          <div className="xl:hidden flex items-center gap-2.5">
            <Link
              href="/donate"
              className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm transition-colors"
            >
              Donate
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
