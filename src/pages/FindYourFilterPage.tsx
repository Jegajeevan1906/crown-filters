import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Droplets, ShieldCheck } from 'lucide-react';
import { FilterFinderWizard } from '../components/FilterFinderWizard';
import { SeoHead } from '../components/SeoHead';

export function FindYourFilterPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Find Your Filter', path: '/find-your-filter' },
  ];

  return (
    <>
      <SeoHead
        title="Find Your Perfect Water Filter | Interactive Water Assessment | Crown Filters"
        description="Answer six simple questions about your water source, scaling or taste observations, and household or commercial usage to discover suitable filtration approaches."
        canonicalPath="/find-your-filter"
        breadcrumbs={breadcrumbs}
      />

      {/* Compact top title strip so Step 1 — Water Source stays immediately at the top of the viewport */}
      <section className="border-b border-[#BDD5E8] bg-gradient-to-b from-[#CCE0F0]/60 to-[#D5E4F1]/20 py-3.5 sm:py-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-1">
              <ol className="flex items-center gap-1.5 text-xs text-[#64748B]">
                <li>
                  <Link to="/" className="transition hover:text-[#073B5C]">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-[#64748B]" />
                  <span className="font-medium text-[#1261A0]">Find Your Filter</span>
                </li>
              </ol>
            </nav>
            <h1 className="font-serif text-xl font-extrabold tracking-tight text-[#073B5C] sm:text-2xl">
              Find Your Perfect Water Filter
            </h1>
          </div>
          <p className="text-xs font-medium text-[#64748B] sm:text-right">
            The right water solution starts with the right questions.
          </p>
        </div>
      </section>

      <section className="bg-transparent pb-12 pt-4 sm:pb-16 sm:pt-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FilterFinderWizard stepAnchorId="water-source" resetOnHashTarget />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5">
              <Droplets className="h-5 w-5 text-[#1261A0]" />
              <h2 className="mt-3 font-serif text-sm font-bold text-[#073B5C]">
                No Automatic RO Bias
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                Low-TDS municipal water doesn&apos;t always benefit from Reverse Osmosis. We surface
                UV, UF, and carbon approaches whenever they align better.
              </p>
            </div>
            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5">
              <ShieldCheck className="h-5 w-5 text-[#1261A0]" />
              <h2 className="mt-3 font-serif text-sm font-bold text-[#073B5C]">
                Honest Technical Limits
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                Visual symptoms never confirm water safety on their own. Final configuration always
                incorporates water testing (TDS, hardness, and source stability).
              </p>
            </div>
            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5">
              <CheckCircle2 className="h-5 w-5 text-[#1261A0]" />
              <h2 className="mt-3 font-serif text-sm font-bold text-[#073B5C]">
                Domestic &amp; Commercial Paths
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                Whether sizing for a two-person flat or estimating daily litres for a restaurant or
                clinic, the questionnaire adapts smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
