import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/public/PageHeader';

export type ProgrammeContent = {
  name: string;
  image?: { src: string; alt: string };
  headline: string;
  intro: string[];
  objectivesHeading?: string;
  objectives: string[];
  extraSections?: { heading: string; note?: string; items?: string[]; body?: string }[];
  callToAction: { heading: string; body: string };
  buttons: { label: string; href: string; primary?: boolean }[];
};

/** Shared layout for programme pages whose copy comes from the Master Website Content document. */
export default function ProgrammeTemplate({ content }: { content: ProgrammeContent }) {
  return (
    <div>
      <PageHeader
        align="left"
        eyebrow={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/programs" className="hover:underline">← All programmes</Link>
            <span className="font-bold uppercase tracking-wider text-white">{content.name}</span>
          </div>
        }
        title={content.headline}
      />

      {content.image ? (
        <div className="bg-white dark:bg-background-dark pt-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative h-64 sm:h-80 md:h-[26rem] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-lg">
              <Image src={content.image.src} alt={content.image.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 1024px" priority />
            </div>
          </div>
        </div>
      ) : null}

      <section className="py-14 md:py-16 bg-white dark:bg-background-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {content.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="py-16 bg-slate-50 dark:bg-surface-dark border-y border-slate-200/70 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-1 w-12 rounded-full bg-primary mb-4" aria-hidden />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-7 tracking-tight">
            {content.objectivesHeading ?? 'Programme objectives'}
          </h2>
          <ul className="grid gap-3.5 md:grid-cols-2">
            {content.objectives.map((o) => (
              <li key={o} className="flex gap-3 rounded-2xl bg-white dark:bg-background-dark p-5 border border-slate-200/80 dark:border-slate-700 shadow-sm">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" aria-hidden />
                <span className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {content.extraSections?.map((s) => (
        <section key={s.heading} className="py-16 bg-white dark:bg-background-dark border-b border-slate-100 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">{s.heading}</h2>
            {s.note ? <p className="text-slate-500 mb-4 text-sm sm:text-base">{s.note}</p> : null}
            {s.body ? <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{s.body}</p> : null}
            {s.items ? (
              <ul className="grid gap-3.5 md:grid-cols-2 mt-4">
                {s.items.map((i) => (
                  <li key={i} className="rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 p-5 text-slate-700 dark:text-slate-200 text-sm sm:text-base">
                    {i}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}

      <section className="py-20 bg-gradient-to-br from-primary to-[#991B1B] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight mb-4">{content.callToAction.heading}</h2>
          <p className="text-white/90 text-base sm:text-lg mb-8 leading-relaxed">{content.callToAction.body}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {content.buttons.map((b) => (
              <Link
                key={b.label}
                href={b.href}
                className={
                  b.primary
                    ? 'inline-flex items-center justify-center px-7 py-3 bg-white text-primary font-semibold rounded-full hover:bg-slate-100 shadow-sm transition'
                    : 'inline-flex items-center justify-center px-7 py-3 border border-white/60 text-white font-semibold rounded-full hover:bg-white hover:text-primary transition'
                }
              >
                {b.label} <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
