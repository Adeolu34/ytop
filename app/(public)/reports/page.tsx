import Link from 'next/link';
import { CheckCircle2, FileText } from 'lucide-react';
import { getPublicDocuments } from '@/lib/public-documents';
import PageHeader from '@/components/public/PageHeader';
import Reveal from '@/components/public/Reveal';

/** CDN ISR: documents published in the admin appear within a minute. */
export const revalidate = 60;

export const metadata = {
  title: 'Reports and Publications | YTOP Global',
  description:
    'Annual reports, programme reports, research publications, policy briefs and learning resources from YTOP Global.',
};

// Copy: Master Website Content document, 8.3 and 4.3. Documents are published in the admin (Documents).
const RESOURCE_TYPES = [
  'Annual reports.',
  'Programme reports.',
  'Research publications.',
  'Policy briefs.',
  'Learning resources.',
  'Organisational publications.',
];

export default async function ReportsPage() {
  const reports = (await getPublicDocuments()).filter((d) => d.category === 'REPORT');

  return (
    <>
      <PageHeader title="Reports and Resources" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <Reveal>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-4 max-w-3xl leading-relaxed">
            Access selected publications that document our work, share programme findings and provide information about our development priorities.
          </p>
          <p className="text-sm font-semibold uppercase tracking-wider text-secondary dark:text-blue-300 mb-4">Available resources may include:</p>
          <ul className="grid gap-3.5 md:grid-cols-2 mb-14">
            {RESOURCE_TYPES.map((r) => (
              <li key={r} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 p-4 text-slate-700 dark:text-slate-200 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" aria-hidden />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="pt-10 border-t border-slate-200/80 dark:border-slate-800">
          <div className="h-1 w-12 rounded-full bg-primary mb-4" aria-hidden />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Published documents</h2>
          {reports.length > 0 ? (
            <ul className="space-y-4">
              {reports.map((r, idx) => (
                <li key={r.id}>
                  <Reveal delay={idx * 60}>
                    <div className="flex gap-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-surface-dark p-5 shadow-sm hover:shadow-md transition-shadow">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                        <FileText className="w-5 h-5" aria-hidden />
                      </span>
                      <div>
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 dark:text-white hover:text-primary hover:underline">
                          {r.title}
                        </a>
                        {r.period ? <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{r.period}</p> : null}
                        {r.description ? <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">{r.description}</p> : null}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-slate-50/70 dark:bg-surface-dark p-6 text-slate-600 dark:text-slate-400">
              No reports have been published here yet. They will appear as they are approved. In the meantime, see our{' '}
              <Link href="/events#previous-events" className="text-primary font-semibold hover:underline">event archive</Link>{' '}
              and <Link href="/impact" className="text-primary font-semibold hover:underline">impact framework</Link>.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
