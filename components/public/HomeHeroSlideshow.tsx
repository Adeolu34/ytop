'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ORG_FOUNDED_YEAR, ORG_RC_NUMBER } from '@/lib/org';

const SLIDE_INTERVAL_MS = 5000;

const HERO_SLIDES = [
  { src: '/media/2025/10/DSC0289.jpg', alt: 'YTOP Global conference participants engaged at an event' },
  { src: '/media/2025/04/DSC0326-scaled.jpg', alt: 'YTOP Global community engagement conference audience' },
  { src: '/media/2025/08/c495ab60-a6d8-4610-98d1-eade65239a24_2048x1411.jpg', alt: 'YTOP Global youth empowerment lecture hall session' },
  { src: '/media/2025/08/IMG_3377.jpg', alt: 'YTOP Global large auditorium gathering of young people' },
  { src: '/media/2025/09/WhatsApp-Image-2025-09-18-at-14.44.29_da1e90ac.jpg', alt: 'YTOP Global group with YTOP banner at community event' },
  { src: '/media/2025/09/WhatsApp-Image-2025-09-18-at-06.39.15_1a649190.jpg', alt: 'YTOP Global large outdoor SDG youth group gathering' },
];

export default function HomeHeroSlideshow() {
  const [index, setIndex] = useState(0);
  const len = HERO_SLIDES.length;
  const nextIndex = (index + 1) % len;
  const slot0Visible = index % 2 === 0;
  const slot0Slide = slot0Visible ? HERO_SLIDES[index] : HERO_SLIDES[nextIndex];
  const slot1Slide = slot0Visible ? HERO_SLIDES[nextIndex] : HERO_SLIDES[index];

  const goTo = useCallback((i: number) => setIndex(i), []);
  const next = useCallback(() => setIndex((i) => (i + 1) % len), [len]);

  useEffect(() => {
    const id = setInterval(next, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [next]);

  return (
    <>
      <section className="relative min-h-[78vh] flex items-center justify-center overflow-hidden bg-slate-950">
        {/* Slide 0 */}
        <div
          className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: slot0Visible ? 1 : 0 }}
          aria-hidden={!slot0Visible}
        >
          <Image
            src={slot0Slide.src}
            alt={slot0Slide.alt}
            fill
            className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${slot0Visible ? 'scale-105' : 'scale-100'}`}
            priority={index === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/45 to-slate-950/90" />
        </div>
        {/* Slide 1 */}
        <div
          className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: slot0Visible ? 0 : 1 }}
          aria-hidden={slot0Visible}
        >
          <Image
            src={slot1Slide.src}
            alt={slot1Slide.alt}
            fill
            className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${!slot0Visible ? 'scale-105' : 'scale-100'}`}
            priority={false}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/45 to-slate-950/90" />
        </div>

        {/* Hero Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <span className="animate-fade-up inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 text-xs sm:text-sm font-semibold tracking-wider mb-7 uppercase">
              Since {ORG_FOUNDED_YEAR} • {ORG_RC_NUMBER}
            </span>
            <h1 className="animate-fade-up-1 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-white leading-[1.08] text-balance">
              Developing Young People. Strengthening Communities.{' '}
              <span className="text-blue-200">Building the Future.</span>
            </h1>
            <p className="animate-fade-up-2 max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl font-normal text-slate-200 mb-10 leading-relaxed text-pretty">
              Creating opportunities for young people to lead, grow and contribute to sustainable development.
            </p>
            <div className="animate-fade-up-3 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white text-base sm:text-lg px-8 py-3.5 rounded-full font-semibold shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5"
              >
                Support Our Work
              </Link>
              <Link
                href="/impact"
                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-secondary text-base sm:text-lg px-8 py-3.5 rounded-full font-semibold transition-all hover:-translate-y-0.5"
              >
                Explore Our Impact
              </Link>
            </div>
            <p className="animate-fade-up-3 mt-7 text-center">
              <Link
                href="/programs"
                className="inline-flex items-center text-sm sm:text-base text-blue-200 font-medium hover:text-white underline underline-offset-4 transition-colors"
              >
                Discover Our Programmes
              </Link>
            </p>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-7 left-0 right-0 z-10 flex justify-center gap-2.5">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className="h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
              style={{
                width: i === index ? '1.75rem' : '0.5rem',
                backgroundColor: i === index ? 'white' : 'rgba(255,255,255,0.45)',
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Editorial Context Band */}
      <div className="bg-[#0B193E] border-t border-white/10 text-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 text-sm sm:text-base leading-relaxed text-slate-300">
            <div className="space-y-3">
              <p>Young people are a powerful force for social and economic development. However, talent and ambition alone do not guarantee opportunity.</p>
              <p>Access to quality learning, mentorship, leadership development, professional networks and meaningful participation remains uneven.</p>
            </div>
            <div className="space-y-3">
              <p>YTOP Global addresses these gaps by equipping young people with the knowledge, skills, confidence, and opportunities they need to become responsible leaders and active contributors to their communities.</p>
              <p>Through leadership development, capacity building, mentorship, education and community-based initiatives, we support young people to turn their potential into meaningful action.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
