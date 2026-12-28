import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppLink } from '../config/business';
import { getServiceBySlug, SERVICES, type ServiceItem } from '../data/services';
import { trackConversionEvent } from '../services/analytics';
import { NotFoundPage } from './LegalPages';

interface ServiceDetailPageProps {
  slug: string;
  onEnquireService: (service: ServiceItem) => void;
}

export function ServiceDetailPage({ slug, onEnquireService }: ServiceDetailPageProps) {
  const service = getServiceBySlug(slug);
  if (!service) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our Services', path: '/services' },
    { name: service.name, path: service.route },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    areaServed: { '@type': 'City', name: 'Bengaluru' },
    provider: { '@type': 'Organization', name: 'Crown Filters' },
  };

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <SeoHead
        title={service.seo.title}
        description={service.seo.description}
        canonicalPath={service.route}
        breadcrumbs={breadcrumbs}
        schemas={[serviceSchema]}
      />

      <PageHeader
        eyebrow={`Service ${service.number} • ${service.name}`}
        title={service.heading}
        subtitle={service.description}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Editorial overview */}
            <div className="space-y-8 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#DCE7ED] bg-[#F3F8FA]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-[Manrope] text-2xl font-bold text-[#073B5C]">
                  How Crown Filters Approaches {service.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#172B3A]">
                  {service.editorialIntro}
                </p>
              </div>

              <div>
                <h3 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
                  What We Inspect &amp; Coordinate
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.whatWeCheck.map((item) => (
                    <div key={item.title} className="crown-card p-5">
                      <h4 className="font-[Manrope] text-sm font-bold text-[#073B5C]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {service.targetCustomers && (
                <div>
                  <h3 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
                    Establishments We Serve
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.targetCustomers.map((target) => (
                      <span
                        key={target}
                        className="rounded-md border border-[#DCE7ED] bg-[#F3F8FA] px-3.5 py-2 text-xs font-semibold text-[#073B5C]"
                      >
                        {target}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
                  Service Questions
                </h3>
                <div className="mt-4">
                  <FaqAccordion
                    items={service.faqs.map((f, i) => ({
                      id: `${service.slug}-faq-${i}`,
                      question: f.question,
                      answer: f.answer,
                      category: 'Services',
                    }))}
                  />
                </div>
              </div>
            </div>

            {/* Right action & checklist sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
              <div className="rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Service Scope
                </p>
                <h3 className="mt-1 font-[Manrope] text-xl font-bold text-[#073B5C]">
                  Included Under {service.name}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#172B3A]">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#36BFD0]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#DCE7ED] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                    Common Situations
                  </p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#64748B]">
                    {service.whenToBook.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1261A0]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-3">
                  <button
                    type="button"
                    onClick={() => onEnquireService(service)}
                    className="w-full rounded-lg bg-[#073B5C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
                  >
                    Enquire Now for {service.shortTitle}
                  </button>
                  <a
                    href={buildWhatsAppLink(
                      `Hello Crown Filters, I need assistance with ${service.name} in Bengaluru.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', {
                        label: 'service_detail_whatsapp',
                        service: service.name,
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-5 py-3 text-sm font-semibold text-[#073B5C] hover:border-[#36BFD0]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#1261A0]" />
                    Discuss on WhatsApp
                  </a>
                </div>
              </div>

              <div className="crown-surface rounded-xl border border-[#C6DAEA] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Other Crown Filters Services
                </p>
                <div className="mt-3 space-y-2">
                  {otherServices.map((other) => (
                    <Link
                      key={other.slug}
                      to={other.route}
                      className="flex items-center justify-between rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-[#073B5C] transition hover:border-[#DCE7ED] hover:bg-[#F3F8FA]"
                    >
                      <span>{other.name}</span>
                      <ArrowRight className="h-4 w-4 text-[#1261A0]" />
                    </Link>
                  ))}
                </div>
                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1261A0]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Services Overview
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
