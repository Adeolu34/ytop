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
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Slide 0 */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out"
        style={{ opacity: slot0Visible ? 1 : 0 }}
        aria-hidden={!slot0Visible}
      >
        <Image
          src={slot0Slide.src}
          alt={slot0Slide.alt}
          fill
          className="object-cover object-center"
          priority={index === 0}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-slate-900/90" />
      </div>
      {/* Slide 1 */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out"
        style={{ opacity: slot0Visible ? 0 : 1 }}
        aria-hidden={slot0Visible}
      >
        <Image
          src={slot1Slide.src}
          alt={slot1Slide.alt}
          fill
          className="object-cover object-center"
          priority={false}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-slate-900/90" />
      </div>

      {/* Content - stitch hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100/90 dark:bg-blue-900/50 text-secondary dark:text-blue-300 text-sm font-bold tracking-wide mb-6 uppercase">
            Since {ORG_FOUNDED_YEAR} • {ORG_RC_NUMBER}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 text-white leading-tight drop-shadow-lg text-balance">
            Developing Young People. Strengthening Communities. <br />
            <span className="hero-text-gradient">Building the Future.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl font-semibold text-white mb-8 leading-relaxed drop-shadow-md">
            Creating opportunities for young people to lead, grow and contribute to sustainable development.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/donate"
              className="bg-primary hover:bg-primary-hover text-white text-lg px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-1"
            >
              Support Our Work
            </Link>
            <Link
              href="/impact"
              className="bg-white/95 dark:bg-gray-800/95 text-secondary dark:text-white border-2 border-white/80 dark:border-gray-600 hover:bg-secondary hover:text-white dark:hover:bg-gray-700 text-lg px-8 py-4 rounded-full font-bold transition-all transform hover:-translate-y-1"
            >
              Explore Our Impact
            </Link>
          </div>
          <p className="mt-6 text-center">
            <Link href="/programs" className="text-white font-semibold underline underline-offset-4 hover:text-white/80 drop-shadow-md">
              Discover Our Programmes
            </Link>
          </p>
          <div className="max-w-2xl mx-auto space-y-3 text-base md:text-lg text-white/95 mt-10 leading-relaxed text-pretty drop-shadow-md">
            <p>Young people are a powerful force for social and economic development. However, talent and ambition alone do not guarantee opportunity.</p>
            <p>Access to quality learning, mentorship, leadership development, professional networks and meaningful participation remains uneven.</p>
            <p>YTOP Global addresses these gaps by equipping young people with the knowledge, skills, confidence, and opportunities they need to become responsible leaders and active contributors to their communities.</p>
            <p>Through leadership development, capacity building, mentorship, education and community-based initiatives, we support young people to turn their potential into meaningful action.</p>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className="h-2.5 w-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
            style={{
              backgroundColor: i === index ? 'white' : 'rgba(255,255,255,0.5)',
              transform: i === index ? 'scale(1.25)' : 'scale(1)',
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
