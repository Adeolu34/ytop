import Link from 'next/link';
import HomeHeroSlideshow from '@/components/public/HomeHeroSlideshow';
import { loadWithDatabaseFallback } from '@/lib/public-db';
import { mongoTestimonialsList } from '@/lib/mongo-testimonials-store';
import { generateSEOMetadata } from '@/components/SEOHead';
import FooterNewsletterForm from '@/components/public/layout/FooterNewsletterForm';
import { getSiteContent } from '@/lib/site-content';
import { ArrowRight, Quote } from 'lucide-react';
import Reveal from '@/components/public/Reveal';

/** CDN ISR: 60s (see lib/public-page-config.ts). Must be a literal for Next.js. */
export const revalidate = 60;

export function generateMetadata() {
  return generateSEOMetadata({
    title: 'YTOP Global | Youth Empowerment, Leadership and Community Development',
    description:
      'YTOP Global empowers young people through leadership development, education, mentorship, capacity building and community engagement in Nigeria and beyond.',
    url: '/',
    image: '/media/2025/10/DSC0289.jpg',
    type: 'website',
    keywords:
      'Youth empowerment organisation Nigeria, youth leadership development, youth development NGO, leadership programmes for young people, community development Nigeria',
  });
}

// Copy: Master Website Content document, Part One (1.1 to 1.11), in the document's order.

const CHALLENGES = [
  'Unequal access to practical learning and development opportunities.',
  'Limited exposure to mentorship and professional guidance.',
  'Skills gaps between education and employment requirements.',
  'Inadequate opportunities for youth leadership and participation.',
  'Limited access to professional networks and development resources.',
  "Barriers to young people's involvement in community decision-making.",
];

const APPROACH = [
  { num: '01', title: 'Leadership Development', description: 'We create opportunities for young people to develop leadership competencies, ethical decision-making, responsibility, and the ability to contribute to their communities.' },
  { num: '02', title: 'Capacity Building', description: 'We support the development of practical knowledge and skills through training, workshops, learning sessions, and structured development activities.' },
  { num: '03', title: 'Education and Career Development', description: 'We promote learning, career awareness, professional readiness and access to information that helps young people make informed decisions about their futures.' },
  { num: '04', title: 'Mentorship and Guidance', description: 'We connect young people with experienced individuals who can provide guidance, professional perspectives and support for personal and career development.' },
  { num: '05', title: 'Community Development', description: 'We mobilise young people to participate in initiatives that respond to local needs and strengthen community wellbeing.' },
  { num: '06', title: 'Youth Participation and Advocacy', description: 'We encourage young people to contribute to conversations, decisions and actions that affect their lives and communities.' },
];

const FEATURED_PROGRAMMES = [
  { title: 'Rise of Warriors', desc: 'A leadership and personal development initiative designed to encourage young people to recognise their potential, strengthen their leadership abilities and take responsibility for positive change.', cta: 'Explore Rise of Warriors', href: '/programs/rise-of-warriors' },
  { title: 'Rise of 100 Leaders', desc: 'An initiative focused on developing young leaders through structured learning, mentorship, professional exposure and leadership development opportunities.', cta: 'Explore Rise of 100 Leaders', href: '/programs/rise-of-100-leaders' },
  { title: 'Youth on a Mission', desc: 'A youth development initiative that encourages young people to identify their strengths, pursue purposeful development, and contribute positively to society.', cta: 'Explore Youth on a Mission', href: '/programs/youth-on-a-mission' },
  { title: 'Project 300', desc: 'A school outreach initiative aimed at expanding access to leadership education, career guidance, and personal development opportunities among secondary school students.', cta: 'Explore Project 300', href: '/programs/project-300' },
  { title: 'Food4All', desc: 'A community-focused initiative that contributes to food security and support for vulnerable populations through targeted interventions.', cta: 'Explore Food4All', href: '/programs/food4all' },
  { title: 'YTOP Conference', desc: 'A platform for bringing together young people, development practitioners and institutional stakeholders to exchange knowledge, discuss emerging challenges and explore opportunities for collaboration.', cta: 'Explore Our Conference', href: '/programs/ytop-conference' },
];

// Used until stories are added in the admin (Stories). Excerpts are verbatim from the people named.
const FALLBACK_STORIES = [
  { quote: 'If you are looking for a community to grow in, YTOP has your back.', name: 'Oluwadamilotun Bonita Falola', role: 'Programme participant' },
  { quote: 'They are a global organisation that will hold you by hand till you’re able to stand on your own.', name: 'Adeniyi Christianah', role: 'Obafemi Awolowo University' },
  { quote: 'I learnt a lot, grew, developed myself, challenged myself and also did task I never imagined I could do.', name: 'Doris Oladotun Owoeye', role: 'Participant and team member' },
];

const outlineButton =
  'inline-flex items-center justify-center px-7 py-3 border border-secondary/30 text-secondary dark:border-white/30 dark:text-white font-semibold rounded-full hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-200';
const solidButton =
  'inline-flex items-center justify-center px-7 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-full shadow-sm hover:shadow transition-all duration-200';

export default async function HomePage() {
  const { impactFigures: IMPACT_FIGURES } = await getSiteContent();
  const dbStories = await loadWithDatabaseFallback({
    load: async () =>
      (await mongoTestimonialsList({ featuredOnly: true, limit: 3 })).map((t) => ({
        quote: t.content,
        name: t.name,
        role: [t.position, t.company].filter(Boolean).join(' · ') || 'Participant',
      })),
    fallback: [] as { quote: string; name: string; role: string }[],
    onError(error) {
      console.error('Homepage stories unavailable, using built-in examples:', error);
    },
  });
  const stories = dbStories.length > 0 ? dbStories : FALLBACK_STORIES;

  return (
    <>
      {/* 1.1 Hero */}
      <HomeHeroSlideshow />

      {/* 1.2 Organisational Introduction */}
      <section className="py-20 md:py-24 bg-white dark:bg-background-dark" aria-labelledby="who-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="h-1 w-12 rounded-full bg-primary mb-5" aria-hidden />
              <h2 id="who-heading" className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
                Who We Are
              </h2>
              <Link href="/about" className={solidButton}>
                Learn More About YTOP
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden />
              </Link>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>YTOP Global is a youth-focused development organisation committed to strengthening young people&apos;s capacity to contribute meaningfully to society.</p>
              <p>We believe that youth development requires more than occasional training or motivational activities. It requires sustained investment in knowledge, practical skills, leadership, mentorship, opportunities, and supportive institutions.</p>
              <p>Our work focuses on creating platforms where young people can learn, build their skills, engage with experienced professionals, and contribute to community development.</p>
              <p>We work with individuals, institutions, volunteers and development partners to expand opportunities for young people and support locally relevant solutions to development challenges.</p>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 1.3 Impact at a Glance */}
      {IMPACT_FIGURES.length > 0 ? (
        <section className="py-20 md:py-24 bg-[#0B193E] text-white" aria-labelledby="reach-heading">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 max-w-3xl mx-auto">
              <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
              <h2 id="reach-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Our Work. Our Reach. Our Results.
              </h2>
              <p className="text-blue-100/90 text-base sm:text-lg leading-relaxed">
                Our commitment to youth development is reflected in the programmes we implement, the institutions we engage and the communities we serve.
              </p>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {IMPACT_FIGURES.map((f, idx) => (
                <Reveal key={f.label} delay={(idx % 3) * 80}>
                  <div className="h-full rounded-2xl bg-white/[0.05] border border-white/10 hover:border-white/25 p-7 text-center backdrop-blur-sm transition-colors duration-200">
                    <dd className="font-display text-4xl md:text-5xl font-extrabold text-white tabular-nums tracking-tight">
                      {f.value}
                    </dd>
                    <dt className="mt-2.5 text-sm sm:text-base font-semibold text-blue-100 first-letter:uppercase">
                      {f.label}
                    </dt>
                    {f.period || f.source ? (
                      <p className="mt-1.5 text-xs sm:text-sm text-blue-200/75">
                        {[f.period, f.source].filter(Boolean).join(' · ')}
                      </p>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </dl>
            <p className="mt-10 text-center text-sm sm:text-base text-blue-100/85 max-w-3xl mx-auto leading-relaxed">
              These figures reflect our documented activities and organisational records. We continue to strengthen our monitoring and evaluation systems to measure not only participation but also the outcomes of our interventions.
            </p>
            <div className="mt-8 text-center">
              <Link
                href="/impact"
                className="inline-flex items-center justify-center px-7 py-3 bg-white text-secondary font-semibold rounded-full hover:bg-blue-50 transition-colors shadow-sm"
              >
                Explore Our Impact
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* 1.4 The Challenge We Address */}
      <section className="py-20 md:py-24 bg-slate-50 dark:bg-surface-dark" aria-labelledby="challenge-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
            <h2 id="challenge-heading" className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Opportunity Should Not Depend on Where a Young Person Starts.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-3">
              Across many communities, young people face barriers that limit their ability to develop their potential and participate fully in society.
            </p>
            <p className="font-semibold text-sm uppercase tracking-wider text-secondary dark:text-blue-300">
              These challenges include:
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHALLENGES.map((c, idx) => (
              <li key={c}>
                <Reveal delay={(idx % 2) * 80} className="h-full">
                  <div className="h-full flex items-start gap-4 rounded-2xl bg-white dark:bg-gray-800/80 border border-slate-200/80 dark:border-gray-700 hover:border-slate-300 p-6 shadow-sm transition-colors duration-200">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-display text-xs font-bold">
                      0{idx + 1}
                    </span>
                    <span className="text-slate-700 dark:text-gray-200 text-base leading-relaxed">{c}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-2 text-center text-slate-600 dark:text-gray-300 max-w-3xl mx-auto text-base leading-relaxed">
            <p>Addressing these challenges requires deliberate investment in people, institutions and community-based development.</p>
            <p>YTOP Global contributes to this effort by creating opportunities for learning, leadership, collaboration and practical engagement.</p>
          </div>
        </div>
      </section>

      {/* 1.5 Our Development Approach */}
      <section className="py-20 md:py-24 bg-white dark:bg-background-dark" aria-labelledby="approach-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
            <h2 id="approach-heading" className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              How We Create Opportunities for Change
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-base sm:text-lg">
              We approach youth development through six interconnected areas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH.map((item, idx) => (
              <Reveal key={item.num} delay={(idx % 3) * 80} className="h-full">
                <div className="h-full group p-7 bg-slate-50/70 dark:bg-surface-dark rounded-2xl border border-slate-200/80 dark:border-gray-700 hover:bg-white dark:hover:bg-slate-800 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-200">
                  <span className="inline-flex items-center justify-center rounded-lg bg-primary/10 px-2.5 py-1 font-display text-xs font-bold text-primary">
                    {item.num}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-4 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 1.6 Featured Programmes */}
      <section className="py-20 md:py-24 bg-[#0F2357] dark:bg-slate-900 text-white" aria-labelledby="programmes-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
            <h2 id="programmes-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-3">
              Programmes That Turn Development Priorities into Action
            </h2>
            <p className="text-blue-100/90 text-base sm:text-lg">
              Our programmes provide structured opportunities for young people to learn, lead, participate and contribute.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PROGRAMMES.map((p, idx) => (
              <Reveal key={p.title} delay={(idx % 3) * 80} className="h-full">
                <div className="h-full group flex flex-col rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 hover:border-white/25 hover:-translate-y-0.5 transition-all duration-200 p-7">
                  <h3 className="font-display font-bold text-xl mb-3 text-white">{p.title}</h3>
                  <p className="text-blue-100/85 text-sm leading-relaxed mb-6 flex-1">{p.desc}</p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center text-sm font-semibold text-white group-hover:text-blue-200 transition-colors self-start"
                  >
                    {p.cta}
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/programs"
              className="inline-flex items-center px-7 py-3 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white hover:text-secondary transition-colors"
            >
              Discover Our Programmes <ArrowRight className="ml-2 w-4 h-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 1.7 Impact Stories */}
      <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900/50" aria-labelledby="stories-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
            <h2 id="stories-heading" className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Behind Every Programme Is a Human Story.
            </h2>
            <p className="text-slate-600 dark:text-gray-300">The value of youth development is best understood through the experiences of the people involved.</p>
            <p className="text-slate-600 dark:text-gray-300">Our impact stories document how participation in learning, mentorship, and community initiatives influences individuals and their communities.</p>
            <p className="text-slate-600 dark:text-gray-300">Through these stories, we highlight the experiences, contributions and progress of young people who have engaged with YTOP programmes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 90} className="h-full">
                <figure className="h-full flex flex-col justify-between bg-white dark:bg-surface-dark p-7 rounded-2xl shadow-sm border border-slate-200/80 dark:border-gray-700 hover:shadow-md transition-shadow duration-200 relative">
                  <div>
                    <Quote className="w-8 h-8 text-primary/20 mb-4" aria-hidden />
                    <blockquote className="text-slate-700 dark:text-gray-300 mb-6 text-base leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center pt-4 border-t border-slate-100 dark:border-gray-800">
                    <div className="w-10 h-10 rounded-full mr-3.5 flex-shrink-0 bg-secondary text-white flex items-center justify-center font-display text-sm font-bold" aria-hidden>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-slate-900 dark:text-white">{t.name}</p>
                      <p className="text-xs text-primary font-medium">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/impact/stories" className={solidButton}>
              Read Their Stories
              <ArrowRight className="ml-2 w-4 h-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 1.8 Institutional Partnerships */}
      <section className="py-20 bg-white dark:bg-background-dark" aria-labelledby="partners-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-50 dark:bg-surface-dark border border-slate-200/80 dark:border-gray-700 p-8 sm:p-12 md:p-14 text-center">
            <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
            <h2 id="partners-heading" className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
              Progress Requires Collaboration.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-slate-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              <p>Sustainable youth development requires the combined efforts of communities, institutions, businesses, development organisations and individuals.</p>
              <p>YTOP Global welcomes partnerships with organisations that share a commitment to education, leadership development, youth participation and community transformation.</p>
              <p>We work to establish collaborations that combine resources, expertise, networks and implementation capacity to address relevant development priorities.</p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?subject=Partnership%20enquiry" className={solidButton}>
                Partner With YTOP
              </Link>
              <Link href="/get-involved/partner" className={outlineButton}>
                Explore Partnership Opportunities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1.9 Fundraising Section */}
      <section className="py-20 bg-slate-50 dark:bg-surface-dark border-t border-slate-200/70 dark:border-gray-800" aria-labelledby="fundraising-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-1 w-12 rounded-full bg-primary mx-auto mb-5" aria-hidden />
          <h2 id="fundraising-heading" className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
            Invest in Young People. Support the Work That Creates Opportunities.
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-slate-600 dark:text-gray-300 leading-relaxed">
            <p>Many young people have the willingness and ability to contribute to society but lack access to the opportunities and resources that support their development.</p>
            <p>Your support helps YTOP expand its programmes, reach underserved communities and provide more young people with access to learning, mentorship and leadership development.</p>
            <p>Whether you are an individual donor, corporate organisation, foundation or member of the diaspora, you can contribute to this work.</p>
          </div>
          <div className="mt-9 flex flex-col sm:flex-row flex-wrap gap-3.5 justify-center">
            <Link href="/donate" className={solidButton}>Make a Donation</Link>
            <Link href="/get-involved/sponsor" className={outlineButton}>Sponsor a Programme</Link>
            <Link href="/donate#monthly-giving" className={outlineButton}>Become a Monthly Supporter</Link>
          </div>
        </div>
      </section>

      {/* 1.10 Newsletter Section */}
      <section className="py-16 md:py-20 bg-[#0B193E] text-white" aria-labelledby="newsletter-heading">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 id="newsletter-heading" className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Stay Connected to the Work We Do.
          </h2>
          <p className="text-blue-100/90 mb-7 text-sm sm:text-base">
            Receive updates on our programmes, community initiatives, development insights, and opportunities to support young people.
          </p>
          <FooterNewsletterForm />
          <p className="mt-3.5 text-xs sm:text-sm text-blue-200/75">
            By subscribing, you agree to receive relevant updates from YTOP Global. You may unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* 1.11 Final Homepage Call to Action */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-primary to-[#991B1B]" aria-labelledby="final-cta-heading">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 id="final-cta-heading" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 text-balance">
            The Future of Our Communities Depends on the Opportunities We Create Today.
          </h2>
          <div className="space-y-3 text-white/90 text-base sm:text-lg mb-10 max-w-2xl mx-auto">
            <p>Every young person deserves an opportunity to learn, develop, and contribute.</p>
            <p>Join YTOP Global in supporting initiatives that strengthen young people and create pathways for meaningful community participation.</p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 justify-center">
            <Link href="/donate" className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-primary font-semibold rounded-full hover:bg-slate-100 shadow-lg transition-all text-base">
              Support Our Mission
            </Link>
            <Link href="/get-involved/volunteer" className="inline-flex items-center justify-center px-8 py-3.5 border border-white/60 text-white font-semibold rounded-full hover:bg-white hover:text-primary transition-all text-base">
              Become a Volunteer
            </Link>
            <Link href="/get-involved/partner" className="inline-flex items-center justify-center px-8 py-3.5 border border-white/60 text-white font-semibold rounded-full hover:bg-white hover:text-primary transition-all text-base">
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
