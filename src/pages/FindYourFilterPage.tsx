import { CheckCircle2, Droplets, ShieldCheck } from 'lucide-react';
import { FilterFinderWizard } from '../components/FilterFinderWizard';
import { PageHeader } from '../components/PageHeader';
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

      <PageHeader
        eyebrow="Crown Filters Decision Tool"
        title="The Right Water Solution Starts With the Right Questions."
        subtitle="Before we recommend a filter, we would like to understand your water."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FilterFinderWizard />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5">
              <Droplets className="h-5 w-5 text-[#1261A0]" />
              <h2 className="mt-3 font-[Manrope] text-sm font-bold text-[#073B5C]">
                No Automatic RO Bias
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                Low-TDS municipal water doesn&apos;t always benefit from Reverse Osmosis. We surface
                UV, UF, and carbon approaches whenever they align better.
              </p>
            </div>
            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5">
              <ShieldCheck className="h-5 w-5 text-[#1261A0]" />
              <h2 className="mt-3 font-[Manrope] text-sm font-bold text-[#073B5C]">
                Honest Technical Limits
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                Visual symptoms never confirm water safety on their own. Final configuration always
                incorporates water testing (TDS, hardness, and source stability).
              </p>
            </div>
            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5">
              <CheckCircle2 className="h-5 w-5 text-[#1261A0]" />
              <h2 className="mt-3 font-[Manrope] text-sm font-bold text-[#073B5C]">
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

