import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Droplets, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { BUSINESS_CONFIG } from '../config/business';

interface AboutPageProps {
  onOpenConsultation: (subject?: string) => void;
}

export function AboutPage({ onOpenConsultation }: AboutPageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      <SeoHead
        title="About Crown Filters | Water Purification Consultants in Bengaluru"
        description="Learn Crown Filters' water-first philosophy: understanding borewell, tanker, and municipal water before recommending multi-brand purifiers, components, and servicing."
        canonicalPath="/about"
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="About Crown Filters"
        title="Water Is Not One-Size-Fits-All. Neither Are We."
        subtitle="We don't believe in selling the biggest filter. We believe in finding the right one."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-relaxed text-[#172B3A] lg:col-span-7">
              <p className="font-[Manrope] text-xl font-bold text-[#073B5C]">
                Understand the water. Understand the need. Recommend the right solution.
              </p>
              <p>
                At Crown Filters, we believe choosing a water purifier should begin with
                understanding the water itself.
              </p>
              <p>
                Across Bengaluru, two homes on opposite ends of the same neighborhood can have
                markedly different inlet water. One apartment receives consistent municipal Cauvery
                supply with low dissolved solids, another relies on deep borewells, and many toggle
                between tanker deliveries and sump blends throughout the year.
              </p>
              <p>
                Different water sources bring different challenges. Borewell water, tanker water,
                and municipal water may require different treatment approaches. Instead of
                recommending a product based on its price tag or popularity, we take the time to
                understand your requirements and identify suitable filtration technologies and
                components.
              </p>
              <p>
                From household water purification to commercial RO systems and water softening
                solutions, we aim to make water treatment simpler, smarter, and more dependable.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                {[
                  {
                    title: 'Customer-First Approach',
                    desc: 'Listening to family size, kitchen layout, and real water issues before recommending anything.',
                  },
                  {
                    title: 'Water-Quality Understanding',
                    desc: 'Evaluating TDS, hardness scaling risk, and supply shifts instead of guessing.',
                  },
                  {
                    title: 'Multi-Brand Product Selection',
                    desc: 'Impartial comparison across nine trusted water purifier brands without single-brand pressure.',
                  },
                  {
                    title: 'Component-Based Expertise',
                    desc: 'Knowing how sediment cartridges, membranes, UV lamps, pumps, and resins work together.',
                  },
                  {
                    title: 'Domestic & Commercial Scale',
                    desc: 'Supporting both individual apartment kitchens and higher-volume commercial facilities.',
                  },
                  {
                    title: 'Long-Term Service Support',
                    desc: 'Clean installation, diagnostic repair, safe relocation, and preventive component care.',
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className="crown-card p-5">
                    <div className="flex items-center gap-2 font-[Manrope] text-sm font-bold text-[#073B5C]">
                      <CheckCircle2 className="h-4 w-4 text-[#36BFD0]" />
                      {pillar.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#DCE7ED] bg-[#F3F8FA]">
                <img
                  src="/images/about-assessment.webp"
                  alt="Water testing glassware, TDS meter, and precision brass valves"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[#DCE7ED] bg-white p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                    <Droplets className="h-4 w-4 text-[#36BFD0]" />
                    Core Principle
                  </div>
                  <p className="mt-2 font-[Manrope] text-lg font-bold text-[#073B5C]">
                    &ldquo;Your water has a story. Let&apos;s understand it before choosing its
                    solution.&rdquo;
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to="/find-your-filter"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#073B5C] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261A0]"
                    >
                      Start Water Assessment <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation('Speak With a Water Consultant')}
                      className="rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-xs font-semibold text-[#073B5C] hover:bg-[#F3F8FA]"
                    >
                      Book Consultation
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  <MapPin className="h-4 w-4" />
                  Bengaluru Geographical Reference
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#172B3A]">
                  Crown Filters operates from Bengaluru, Karnataka ({BUSINESS_CONFIG.address.corridorReference}
                  ). Specific street address and confirmed locality coverage remain editable until
                  verification.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {BUSINESS_CONFIG.bengaluruTargetAreas.map((area) => (
                    <span
                      key={area.name}
                      title={area.status}
                      className="rounded border border-[#DCE7ED] bg-white px-2 py-1 text-[11px] font-medium text-[#64748B]"
                    >
                      {area.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

