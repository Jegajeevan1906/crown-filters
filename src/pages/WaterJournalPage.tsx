import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { getJournalBySlug, JOURNAL_ARTICLES, type JournalArticle } from '../data/journal';
import { NotFoundPage } from './LegalPages';

const CATEGORIES: Array<'All' | JournalArticle['category']> = [
  'All',
  'Filtration Basics',
  'Water Quality',
  'Maintenance',
  'Commercial & Softening',
];

export function WaterJournalPage() {
  const { articleSlug } = useParams<{ articleSlug?: string }>();
  const [activeCategory, setActiveCategory] = useState<'All' | JournalArticle['category']>('All');

  if (articleSlug) {
    const article = getJournalBySlug(articleSlug);
    if (!article) return <NotFoundPage />;

    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'The Water Journal', path: '/water-journal' },
      { name: article.title, path: `/water-journal/${article.slug}` },
    ];

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      author: { '@type': 'Organization', name: 'Crown Filters' },
      publisher: { '@type': 'Organization', name: 'Crown Filters' },
    };

    const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

    return (
      <>
        <SeoHead
          title={`${article.title} | The Water Journal | Crown Filters`}
          description={article.excerpt}
          canonicalPath={`/water-journal/${article.slug}`}
          breadcrumbs={breadcrumbs}
          ogType="article"
          schemas={[articleSchema]}
        />

        <PageHeader
          eyebrow={`The Water Journal • ${article.category}`}
          title={article.title}
          subtitle={article.excerpt}
          breadcrumbs={breadcrumbs}
        />

        <article className="bg-transparent py-10 sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE7ED] pb-4 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1261A0]">
                <BookOpen className="h-4 w-4" />
                {article.publishedLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {article.readTime}
              </span>
            </div>

            <div className="mb-10 rounded-xl border border-[#80DDE5] bg-[#F3F8FA] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1261A0]">
                Key Takeaway
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#073B5C] font-medium">
                {article.keyTakeaway}
              </p>
            </div>

            <div className="space-y-9">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3">
                  <h2 className="font-[Manrope] text-2xl font-bold text-[#073B5C]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx} className="text-base leading-relaxed text-[#172B3A]">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="mt-3 space-y-2 rounded-lg border border-[#DCE7ED] bg-[#F3F8FA]/60 p-5 text-sm text-[#172B3A]">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36BFD0]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#DCE7ED] bg-[#073B5C] p-7 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#80DDE5]">
                  Next Step
                </p>
                <p className="mt-1 font-[Manrope] text-lg font-bold">
                  Want help applying this to your home or facility water?
                </p>
              </div>
              <Link
                to={article.relatedServiceSlug}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#36BFD0] px-5 py-2.5 text-sm font-bold text-[#073B5C] hover:bg-[#80DDE5]"
              >
                {article.relatedServiceLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 border-t border-[#DCE7ED] pt-8">
              <div className="flex items-center justify-between">
                <h3 className="font-[Manrope] text-lg font-bold text-[#073B5C]">
                  More From The Water Journal
                </h3>
                <Link
                  to="/water-journal"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1261A0]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> All Articles
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {otherArticles.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/water-journal/${other.slug}`}
                    className="crown-card p-4"
                  >
                    <p className="text-[11px] font-semibold text-[#1261A0]">{other.category}</p>
                    <p className="mt-1 font-[Manrope] text-sm font-bold text-[#073B5C]">
                      {other.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>
      </>
    );
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'The Water Journal', path: '/water-journal' },
  ];

  const visibleArticles =
    activeCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <>
      <SeoHead
        title="The Water Journal | Water Filtration Guides & Bengaluru Insights | Crown Filters"
        description="Read original, clear guides on RO vs UV vs UF, borewell water treatment, TDS readings, membrane replacement, commercial RO plants, and water softeners."
        canonicalPath="/water-journal"
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="Content & Education"
        title="The Water Journal"
        subtitle="Thoughtful, jargon-free guides to understanding source water, filtration components, maintenance signals, and wiser purifier choices."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'border-[#073B5C] bg-[#073B5C] text-white'
                    : 'border-[#C6DAEA] bg-[#E8F1F8] text-[#172B3A] hover:border-[#80DDE5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <article key={article.slug} className="crown-card flex h-full flex-col p-6">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-semibold text-[#1261A0]">{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-3 font-[Manrope] text-xl font-bold leading-snug text-[#073B5C]">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{article.excerpt}</p>
                <div className="mt-auto pt-5">
                  <Link
                    to={`/water-journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073B5C] hover:text-[#1261A0]"
                  >
                    Read Full Guide <ArrowRight className="h-4 w-4 text-[#36BFD0]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
