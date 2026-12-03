import type { ReactNode } from 'react';

type Props = {
  /** The page's single H1. */
  title: ReactNode;
  /** Optional supporting text under the title. Pass paragraphs; spacing is handled here. */
  children?: ReactNode;
  /** Optional small link above the title, such as "← Get Involved". */
  eyebrow?: ReactNode;
  /** Use "left" for pages whose content below is left-aligned. */
  align?: 'center' | 'left';
};

/**
 * The shared navy banner used at the top of every inner page, so titles, spacing and type sizes
 * match across the site. Height follows the content instead of the screen height.
 */
export default function PageHeader({ title, children, eyebrow, align = 'center' }: Props) {
  const centred = align === 'center';
  return (
    <section className="relative overflow-hidden bg-[#0F2357] text-white border-b border-white/10">
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0B193E] via-secondary to-[#172E6E] opacity-95 pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className={centred ? 'text-center' : ''}>
          {eyebrow ? (
            <div className="animate-fade-up mb-4 text-xs sm:text-sm font-semibold tracking-wide text-blue-200">
              {eyebrow}
            </div>
          ) : (
            <div className={`animate-fade-up mb-5 h-1 w-12 rounded-full bg-primary ${centred ? 'mx-auto' : ''}`} aria-hidden />
          )}
          <h1 className="animate-fade-up-1 font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12] tracking-tight text-balance">
            {title}
          </h1>
          {children ? (
            <div
              className={`animate-fade-up-2 mt-5 space-y-3 text-base md:text-lg text-blue-100/90 leading-relaxed text-pretty ${
                centred ? 'mx-auto max-w-3xl' : 'max-w-3xl'
              }`}
            >
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
