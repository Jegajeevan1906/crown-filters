import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES, type ServiceItem } from '../data/services';

interface ServicesPageProps {
  onEnquireService: (service: ServiceItem) => void;
}

export function ServicesPage({ onEnquireService }: ServicesPageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our Services', path: '/services' },
  ];

  const serviceListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Crown Filters Water Purification Services',
    itemListElement: SERVICES.map((svc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: svc.name,
        description: svc.description,
        areaServed: 'Bengaluru',
        provider: { '@type': 'Organization', name: 'Crown Filters' },
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="RO Installation, Repair, Relocation & Water Softening Services | Crown Filters"
        description="Explore Crown Filters' five core services in Bengaluru: RO installation, diagnostic service & repair, uninstallation & relocation, commercial RO systems, and water softening."
        canonicalPath="/services"
        breadcrumbs={breadcrumbs}
        schemas={[serviceListSchema]}
      />

      <PageHeader
        eyebrow="Our Services"
        title="Support That Continues Beyond the Box."
        subtitle="From a purifier's first plumbing connection to diagnostic troubleshooting, relocation, commercial filtration, and whole-house water softening."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <ServiceCard key={svc.id} service={svc} onEnquire={onEnquireService} />
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#073B5C]">
                Need Help Understanding Which Service or Replacement Component Fits?
              </h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Answer six quick questions about your water supply or inspect filtration components
                inside a modern purifier.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/find-your-filter#water-source"
                className="inline-flex items-center gap-2 rounded-lg bg-[#073B5C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
              >
                Find Your Filter
                <ArrowRight className="h-4 w-4 text-[#80DDE5]" />
              </Link>
              <Link
                to="/components"
                className="rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-5 py-3 text-sm font-semibold text-[#073B5C] hover:border-[#36BFD0]"
              >
                View Filtration Components
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

