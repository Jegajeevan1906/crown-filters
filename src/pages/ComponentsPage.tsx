import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { FILTRATION_COMPONENTS, type FiltrationComponent } from '../data/components';

interface ComponentsPageProps {
  onOpenConsultation: (subject?: string) => void;
}

const CATEGORIES: Array<'All' | FiltrationComponent['category']> = [
  'All',
  'Pre-Filtration',
  'Core Purification',
  'Conditioning & Protection',
  'Hydraulics & Softening',
];

export function ComponentsPage({ onOpenConsultation }: ComponentsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | FiltrationComponent['category']
  >('All');

  const visibleComponents =
    selectedCategory === 'All'
      ? FILTRATION_COMPONENTS
      : FILTRATION_COMPONENTS.filter((c) => c.category === selectedCategory);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Filtration Components', path: '/components' },
  ];

  return (
    <>
      <SeoHead
        title="Water Purifier Components & Filtration Technology | Crown Filters"
        description="Understand sediment filters, activated carbon, RO membranes, UV chambers, UF membranes, mineral cartridges, antiscalant dosing, pumps, storage tanks, softener resin, and control valves."
        canonicalPath="/components"
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="Filtration Technology & Components"
        title="Good Water Is a System, Not a Single Component."
        subtitle="A water purifier is not just an outer cabinet with a brand badge. Inside every reliable setup is a sequence of components chosen for the water entering it."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Important advisory banner */}
          <div className="crown-surface mb-8 flex items-start gap-3 rounded-xl border border-[#C6DAEA] p-5 text-sm leading-relaxed text-[#172B3A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1261A0]" />
            <div>
              <span className="font-bold text-[#073B5C]">System Design Principle: </span>
              Not every component listed below is needed in every purifier. A low-TDS municipal
              setup may need sediment, carbon, UV, and UF without an RO membrane or booster pump,
              whereas high-hardness borewell water relies on carefully staged pre-filtration, scale
              control, and membrane separation. Final configuration always depends on water source,
              water analysis, and system design.
            </div>
          </div>

          {/* Category filter pills */}
          <div className="mb-10 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'border-[#073B5C] bg-[#073B5C] text-white'
                    : 'border-[#C6DAEA] bg-[#E8F1F8] text-[#172B3A] hover:border-[#80DDE5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 12 Component catalogue grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleComponents.map((comp) => (
              <article key={comp.id} className="crown-card flex h-full flex-col overflow-hidden">
                <div className="flex items-center justify-between gap-2 border-b border-[#DCE7ED] bg-[#F3F8FA]/80 px-4 py-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1261A0]">
                    {comp.category}
                  </span>
                  <span className="shrink-0 rounded bg-[#073B5C] px-2 py-0.5 text-[10px] font-bold text-white">
                    {comp.order}
                  </span>
                </div>
                <div className="flex aspect-[4/3] items-center justify-center border-b border-[#C6DAEA] bg-[#E8F1F8]/75 p-6">
                  <img
                    src={comp.image}
                    alt={comp.imageAlt}
                    loading="lazy"
                    className="max-h-52 w-auto object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-serif text-xl font-bold text-[#073B5C]">{comp.name}</h2>

                  <dl className="mt-4 space-y-3 text-xs leading-relaxed">
                    <div>
                      <dt className="font-bold uppercase tracking-[0.08em] text-[#1261A0]">
                        What It Does
                      </dt>
                      <dd className="mt-1 text-[#172B3A]">{comp.whatItDoes}</dd>
                    </div>
                    <div>
                      <dt className="font-bold uppercase tracking-[0.08em] text-[#1261A0]">
                        Where It Is Commonly Used
                      </dt>
                      <dd className="mt-1 text-[#64748B]">{comp.whereUsed}</dd>
                    </div>
                    <div>
                      <dt className="font-bold uppercase tracking-[0.08em] text-[#1261A0]">
                        Why It Matters
                      </dt>
                      <dd className="mt-1 text-[#64748B]">{comp.whyItMatters}</dd>
                    </div>
                    <div className="rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] p-3">
                      <dt className="font-bold uppercase tracking-[0.08em] text-[#073B5C]">
                        Compatibility Considerations
                      </dt>
                      <dd className="mt-1 text-[#172B3A]">{comp.compatibilityConsiderations}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#DCE7ED] bg-[#073B5C] p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">
                Looking for Genuine Replacement Cartridges or Component Diagnostics?
              </h2>
              <p className="mt-1.5 text-sm text-[#DCE7ED]">
                Tell us your purifier setup or let our technician evaluate which stage actually
                needs attention.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenConsultation('Component Replacement Enquiry')}
                className="rounded-lg bg-[#36BFD0] px-5 py-3 text-sm font-bold text-[#073B5C] transition hover:bg-[#80DDE5]"
              >
                Enquire About Components
              </button>
              <Link
                to="/find-your-filter#water-source"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Find Your Filter <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

