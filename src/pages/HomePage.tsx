import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Droplets,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { BrandCard } from '../components/BrandCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { FilterFinderWizard } from '../components/FilterFinderWizard';
import { FutureTeaserSection } from '../components/FutureTeaserSection';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { BRANDS, type BrandItem } from '../data/brands';
import { FILTRATION_COMPONENTS } from '../data/components';
import { FAQS } from '../data/faqs';
import { JOURNAL_ARTICLES } from '../data/journal';
import { SERVICES, type ServiceItem } from '../data/services';

interface HomePageProps {
  onEnquireService: (service: ServiceItem) => void;
  onEnquireBrand: (brand: BrandItem) => void;
  onOpenConsultation: (subject?: string) => void;
}

const WHY_CROWN_ITEMS = [
  {
    number: '01',
    title: 'Understand Before Recommending.',
    copy: 'We begin with your water, not a sales pitch.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Multiple Brand Choices.',
    copy: 'Different requirements deserve different options.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Component-Level Understanding.',
    copy: "Because what's inside the purifier matters too.",
    icon: Droplets,
  },
  {
    number: '04',
    title: 'Solutions for Every Scale.',
    copy: 'From individual homes to commercial requirements.',
    icon: Building2,
  },
  {
    number: '05',
    title: 'Installation and After-Sales Support.',
    copy: 'Good service should not end when the installation does.',
    icon: Wrench,
  },
  {
    number: '06',
    title: 'Customer-First Recommendations.',
    copy: "Your actual requirements matter more than a product's price tag.",
    icon: ShieldCheck,
  },
];

const PROCESS_STEPS = [
  {
    step: 'STEP 01',
    title: 'LISTEN',
    detail: 'We understand your requirements.',
  },
  {
    step: 'STEP 02',
    title: 'ASSESS',
    detail: 'We evaluate your water and usage needs.',
  },
  {
    step: 'STEP 03',
    title: 'RECOMMEND',
    detail: 'We suggest suitable filtration technologies, components and brands.',
  },
  {
    step: 'STEP 04',
    title: 'DELIVER',
    detail: 'We coordinate supply, installation and ongoing support.',
  },
];

export function HomePage({
  onEnquireService,
  onEnquireBrand,
  onOpenConsultation,
}: HomePageProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Crown Filters | Water Purifier Consultation, Installation & RO Service in Bengaluru"
        description="Better water begins with better decisions. Crown Filters helps Bengaluru homes and businesses choose, install, and maintain the right water purification and softening solutions."
        canonicalPath="/"
        schemas={[faqSchema]}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#DCE7ED] bg-gradient-to-b from-[#E5ECF2]/80 via-[#EEF2F6]/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-md border border-[#DCE7ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#073B5C]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#36BFD0]" />
                Not another filter seller. Your water solution partner.
              </p>

              <h1 className="mt-5 font-[Manrope] text-3xl font-extrabold leading-[1.14] tracking-tight text-[#073B5C] sm:text-5xl">
                Better Water Begins With Better Decisions.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#172B3A] sm:text-lg">
                Every home has different water. Every family has different needs. At Crown Filters,
                we understand your water, listen to your requirements and recommend filtration
                solutions that make sense.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
                <Link
                  to="/find-your-filter"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#073B5C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1261A0] sm:w-auto"
                >
                  Find Your Perfect Filter
                  <ArrowRight className="h-4 w-4 text-[#80DDE5]" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#DCE7ED] bg-white px-6 py-3.5 text-sm font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-[#F3F8FA] sm:w-auto"
                >
                  Explore Our Services
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#DCE7ED] pt-6 text-xs sm:grid-cols-3">
                <div>
                  <p className="font-[Manrope] font-bold text-[#073B5C]">Source-First Advice</p>
                  <p className="mt-0.5 text-[#64748B]">Borewell, tanker &amp; municipal nuance</p>
                </div>
                <div>
                  <p className="font-[Manrope] font-bold text-[#073B5C]">Multi-Brand Neutral</p>
                  <p className="mt-0.5 text-[#64748B]">9 leading brands compared honestly</p>
                </div>
                <div>
                  <p className="font-[Manrope] font-bold text-[#073B5C]">End-to-End Care</p>
                  <p className="mt-0.5 text-[#64748B]">Install, service, relocate &amp; soften</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] shadow-[0_24px_50px_-24px_rgba(7,59,92,0.22)]">
                <img
                  src="/images/hero-purifier.webp"
                  alt="Modern domestic RO water purifier pouring clear drinking water in a sunlit Bengaluru kitchen"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE7ED] bg-white/95 px-4 py-3.5 backdrop-blur-sm sm:px-5">
                  <p className="text-xs font-medium text-[#172B3A]">
                    <span className="font-bold text-[#073B5C]">Crown Filters</span> &mdash;
                    Understand the water. Understand the need.
                  </p>
                  <a
                    href="#find-filter-section"
                    aria-label="Scroll to interactive filter assessment"
                    className="animate-scroll-cue inline-flex items-center gap-1 text-xs font-semibold text-[#1261A0]"
                  >
                    Assess <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT CROWN FILTERS */}
      <section className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#DCE7ED] bg-[#F3F8FA]">
                <img
                  src="/images/about-assessment.webp"
                  alt="Clean water testing glasses, TDS tester, and brass fittings arranged for consultation"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
                About Crown Filters
              </p>
              <h2 className="mt-2 font-[Manrope] text-3xl font-bold leading-tight text-[#073B5C] sm:text-4xl">
                Water Is Not One-Size-Fits-All. Neither Are We.
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#172B3A]">
                <p>
                  At Crown Filters, we believe choosing a water purifier should begin with
                  understanding the water itself.
                </p>
                <p>
                  Different water sources bring different challenges. Borewell water, tanker water
                  and municipal water may require different treatment approaches.
                </p>
                <p>
                  Instead of recommending a product based on its price tag or popularity, we take
                  the time to understand your requirements and identify suitable filtration
                  technologies and components.
                </p>
                <p>
                  From household water purification to commercial RO systems and water softening
                  solutions, we aim to make water treatment simpler, smarter and more dependable.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Customer-first consultation approach',
                  'Water-quality & TDS understanding',
                  'Multi-brand product selection',
                  'Component-based filtration guidance',
                  'Domestic and commercial expertise',
                  'Long-term installation & service support',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm font-medium text-[#073B5C]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#36BFD0]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] px-5 py-2.5 text-sm font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-white"
                >
                  Read Our Philosophy
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES (5 INDIVIDUAL SERVICE CARDS) */}
      <section className="border-y border-[#DCE7ED] bg-[#E7EEF4]/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
                Our Services
              </p>
              <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl">
                Clean water is essential. Choosing and maintaining the system should feel simple.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1261A0] hover:text-[#073B5C]"
            >
              Compare All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <ServiceCard key={svc.id} service={svc} onEnquire={onEnquireService} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FIND YOUR PERFECT WATER FILTER — INTERACTIVE QUESTIONNAIRE */}
      <section id="find-filter-section" className="bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
              Find Your Perfect Water Filter
            </p>
            <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl">
              Good filtration starts with good questions.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
              Your water has a story. Let&apos;s understand it before choosing its solution—without
              pushing RO where simpler technologies fit better.
            </p>
          </div>

          <FilterFinderWizard compactHeading />
        </div>
      </section>

      {/* 5. WHY CROWN FILTERS */}
      <section className="border-t border-[#DCE7ED] bg-[#E7EEF4]/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
              Why Crown Filters?
            </p>
            <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl">
              Not More Filters. Better Decisions.
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Less selling. More understanding. Because the right filter matters more than the
              fanciest box.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CROWN_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="crown-card p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3F8FA] text-[#1261A0]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-[Manrope] text-xs font-extrabold tracking-[0.14em] text-[#64748B]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[Manrope] text-lg font-bold text-[#073B5C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HOW OUR PROCESS WORKS */}
      <section className="border-t border-[#DCE7ED] bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
              How Our Process Works
            </p>
            <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl">
              Your purifier shouldn&apos;t be a guessing game.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.step}
                className="relative rounded-xl border border-[#DCE7ED] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#1261A0]">
                    {step.step}
                  </span>
                  {index < PROCESS_STEPS.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-[#36BFD0] md:block" />
                  )}
                </div>
                <h3 className="mt-3 font-[Manrope] text-xl font-extrabold text-[#073B5C]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WATER PURIFIER BRANDS SHOWCASE */}
      <section className="border-t border-[#DCE7ED] bg-[#E7EEF4]/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
                Multi-Brand Guidance
              </p>
              <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl">
                Your Favourite Brands. Our Focus on the Right Fit.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Whether you already have a brand in mind or are starting from scratch, we help you
                understand your options. Compare technologies, discuss your requirements and choose
                a system that suits your water and everyday usage.
              </p>
            </div>
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#073B5C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0] lg:self-auto"
            >
              View All 9 Brands
              <ArrowRight className="h-4 w-4 text-[#80DDE5]" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.slice(0, 6).map((brand) => (
              <BrandCard key={brand.id} brand={brand} onEnquire={onEnquireBrand} />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#DCE7ED] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
                Not Sure Which Brand to Choose?
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Tell us about your water. We&apos;ll help narrow down the options.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/find-your-filter"
                className="rounded-lg bg-[#073B5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
              >
                Find My Filter
              </Link>
              <Link
                to="/brands"
                className="rounded-lg border border-[#DCE7ED] px-5 py-2.5 text-sm font-semibold text-[#073B5C] hover:bg-[#F3F8FA]"
              >
                Compare All 9 Brands
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPONENTS & FILTRATION TECHNOLOGY PREVIEW */}
      <section className="border-t border-[#DCE7ED] bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
                Inside the Purifier
              </p>
              <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl">
                Good Water Is a System, Not a Single Component.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Not every component is required in every purifier. Configuration depends on your
                water source, water analysis, and system design.
              </p>
            </div>
            <Link
              to="/components"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1261A0] hover:text-[#073B5C]"
            >
              Explore All 12 Components <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FILTRATION_COMPONENTS.slice(0, 4).map((comp) => (
              <Link key={comp.id} to="/components" className="crown-card group overflow-hidden">
                <div className="aspect-[4/3] bg-[#F3F8FA] p-4">
                  <img
                    src={comp.image}
                    alt={comp.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-[#DCE7ED] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1261A0]">
                    {comp.category}
                  </p>
                  <h3 className="mt-1 font-[Manrope] text-base font-bold text-[#073B5C]">
                    {comp.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                    {comp.whatItDoes}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. COMMERCIAL SOLUTIONS CALLOUT */}
      <section className="border-t border-[#DCE7ED] bg-[#E7EEF4]/75 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[#DCE7ED] bg-white p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
                <Sparkles className="h-3.5 w-3.5 text-[#36BFD0]" />
                Commercial &amp; Institutional Water Treatment
              </span>
              <h2 className="mt-2 font-[Manrope] text-2xl font-bold text-[#073B5C] sm:text-3xl">
                Water Solutions Built for More Than a Household.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Hotels, restaurants, clinics, corporate offices, apartments, and educational
                campuses need capacity-matched commercial RO skids, water softeners, and reliable
                maintenance rather than oversized domestic units.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/commercial-solutions"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#073B5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
                >
                  Discuss Your Commercial Requirement
                  <ArrowRight className="h-4 w-4 text-[#80DDE5]" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Commercial Water Requirement Enquiry')}
                  className="rounded-lg border border-[#DCE7ED] px-5 py-2.5 text-sm font-semibold text-[#073B5C] hover:bg-[#F3F8FA]"
                >
                  Quick Commercial Callback
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/services/commercial-ro.webp"
                alt="Modern stainless commercial reverse osmosis skid installation"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-lg border border-[#DCE7ED] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FUTURE BRAND LAUNCH TEASER */}
      <FutureTeaserSection />

      {/* 11. CUSTOMER TESTIMONIALS */}
      <TestimonialsSection />

      {/* 12. THE WATER JOURNAL PREVIEW */}
      <section className="border-t border-[#DCE7ED] bg-[#E7EEF4]/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
                The Water Journal
              </p>
              <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C]">
                Practical Water Guides Without the Jargon.
              </h2>
            </div>
            <Link
              to="/water-journal"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1261A0] hover:text-[#073B5C]"
            >
              Read All 8 Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {JOURNAL_ARTICLES.slice(0, 3).map((article) => (
              <article key={article.slug} className="crown-card flex flex-col p-6">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-semibold text-[#1261A0]">{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-3 font-[Manrope] text-lg font-bold text-[#073B5C]">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{article.excerpt}</p>
                <Link
                  to={`/water-journal/${article.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-[#073B5C] hover:text-[#1261A0]"
                >
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ SECTION */}
      <section className="border-t border-[#DCE7ED] bg-transparent py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C]">
              Water problems are complicated enough. Choosing a filter shouldn&apos;t be.
            </h2>
          </div>

          <FaqAccordion items={FAQS} showCategories />
        </div>
      </section>
    </>
  );
}

