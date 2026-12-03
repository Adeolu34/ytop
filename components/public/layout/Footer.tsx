import Link from 'next/link';
import Image from 'next/image';
import FooterNewsletterForm from './FooterNewsletterForm';
import SocialIconLinks from '../SocialIconLinks';

const DEFAULT_LOGO = '/media/2023/03/YTOP-PNGGG-2022.png';

type FooterProps = {
  logoUrl?: string | null;
  siteName?: string;
  /** Kept for compatibility; the footer shows the approved organisation name. */
  siteTagline?: string;
};

// Copy: Master Website Content document, Part Twelve.
const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: 'About Us',
    links: [
      { href: '/about', label: 'Our Story' },
      { href: '/about#mission', label: 'Our Mission and Vision' },
      { href: '/team', label: 'Our Team' },
      { href: '/governance', label: 'Governance' },
    ],
  },
  {
    title: 'Our Work',
    links: [
      { href: '/programs', label: 'Our Programmes' },
      { href: '/impact', label: 'Our Impact' },
      { href: '/reports', label: 'Reports and Publications' },
      { href: '/events', label: 'Events' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { href: '/get-involved/volunteer', label: 'Volunteer' },
      { href: '/get-involved/mentor', label: 'Become a Mentor' },
      { href: '/get-involved/campus-ambassadors', label: 'Campus Ambassador' },
      { href: '/get-involved/community', label: 'Join Our Community' },
    ],
  },
  {
    title: 'Support Us',
    links: [
      { href: '/donate', label: 'Make a Donation' },
      { href: '/donate#monthly-giving', label: 'Monthly Giving' },
      { href: '/get-involved/sponsor', label: 'Sponsor a Programme' },
      { href: '/get-involved/partner', label: 'Corporate Partnerships' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { href: '/contact', label: 'Contact Us' },
      { href: 'mailto:admin@ytopglobal.org', label: 'Partnership Enquiries' },
      { href: 'mailto:info@ytopglobal.org', label: 'General Enquiries' },
    ],
  },
];

const linkClass =
  'text-slate-300 hover:text-white hover:translate-x-0.5 transition-all duration-150 inline-block';

export default function Footer({ logoUrl, siteName = 'YTOP Global' }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const logoSrc = logoUrl?.trim() || DEFAULT_LOGO;

  return (
    <footer className="bg-[#0B193E] text-slate-300 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 pr-0 lg:pr-6">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="relative h-11 w-[120px] flex-shrink-0">
                <Image src={logoSrc} alt={siteName} fill className="object-contain object-left" sizes="120px" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-base uppercase tracking-wide">{siteName}</div>
                <div className="text-xs text-blue-200/80">YTOP Youth Empowerment Foundation</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 mb-3">
              Developing young people through leadership, education, mentorship, capacity building and community engagement.
            </p>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              We work to create opportunities for young people to develop their abilities, participate meaningfully in society and contribute to stronger communities.
            </p>
            <SocialIconLinks variant="footer" />

            <div className="mt-8 pt-6 border-t border-white/10">
              <h3 className="text-white font-semibold mb-2.5 text-xs uppercase tracking-wider">Newsletter</h3>
              <FooterNewsletterForm />
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-white font-display font-semibold mb-4 text-xs uppercase tracking-widest text-blue-200/90">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map(({ href, label }) => (
                    <li key={label}>
                      {href.startsWith('mailto:') ? (
                        <a href={href} className={linkClass}>{label}</a>
                      ) : (
                        <Link href={href} className={linkClass}>{label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#081330]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-400">
              <span>© {currentYear} YTOP Youth Empowerment Foundation. All rights reserved.</span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span className="text-slate-300 font-medium">Registration: CAC RC179444</span>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-slate-300">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
              <Link href="/safeguarding" className="hover:text-white transition-colors">Safeguarding</Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
              <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
