import Link from 'next/link';
import { FileText } from 'lucide-react';
import { GOVERNANCE_DOCUMENT_TITLES, getPublicDocuments, governanceUrl } from '@/lib/public-documents';
import PageHeader from '@/components/public/PageHeader';
import Reveal from '@/components/public/Reveal';

/** CDN ISR: documents published in the admin appear within a minute. */
export const revalidate = 60;

export const metadata = {
  title: 'Governance and Accountability | YTOP Global',
  description:
    'How YTOP Global approaches responsible leadership, transparent governance and accountability to beneficiaries, donors and partners.',
};

// Copy: Master Website Content document, 10.3. A document is linked once it is published in the admin
// (Documents) with exactly the title below; until then it is listed without a link.
export default async function GovernancePage() {
  const docs = await getPublicDocuments();

  return (
    <>
      <PageHeader title="Responsible Leadership. Transparent Governance." />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <Reveal>
          <div className="space-y-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            <p>Strong governance supports organisational accountability, responsible decision-making and public confidence.</p>
            <p>YTOP Global recognises the importance of clear leadership responsibilities, institutional oversight and ethical conduct.</p>
            <p>Our governance arrangements provide the framework through which the organisation establishes priorities, supervises its activities and maintains accountability to relevant stakeholders.</p>
            <p>We are committed to strengthening governance practices in line with our constitution, applicable regulations and organisational policies.</p>
          </div>
          <div className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-slate-100 dark:bg-surface-dark border border-slate-200/80 dark:border-slate-700 px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
            <span>Registration: Corporate Affairs Commission, Nigeria, <strong className="text-secondary dark:text-white">RC179444</strong></span>
          </div>
        </Reveal>

        <div className="mt-14 pt-10 border-t border-slate-200/80 dark:border-slate-800">
          <div className="h-1 w-12 rounded-full bg-primary mb-4" aria-hidden />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Public documents</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {GOVERNANCE_DOCUMENT_TITLES.map((title, idx) => {
              const url = governanceUrl(docs, title);
              return (
                <li key={title}>
                  <Reveal delay={(idx % 2) * 80} className="h-full">
                    <div className="h-full flex items-center gap-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-surface-dark p-5 text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                        <FileText className="w-5 h-5" aria-hidden />
                      </span>
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">{title}</a>
                      ) : (
                        <span>
                          <span className="font-semibold text-slate-900 dark:text-white">{title}</span>
                          <span className="block text-xs sm:text-sm text-slate-500 mt-0.5">Will be published when approved</span>
                        </span>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-slate-600 dark:text-slate-400">
            Questions about our governance? <Link href="/contact" className="text-primary font-semibold hover:underline">Contact us</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
