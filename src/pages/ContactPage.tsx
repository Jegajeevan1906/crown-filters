import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppLink, BUSINESS_CONFIG } from '../config/business';
import { trackConversionEvent } from '../services/analytics';

export function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      <SeoHead
        title="Contact Crown Filters | Bengaluru Water Purification Consultation"
        description="Reach Crown Filters in Bengaluru for RO water purifier consultation, servicing, relocation, commercial RO systems, and water softening enquiries."
        canonicalPath="/contact"
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="Contact & Location"
        title="Speak With a Water Consultant."
        subtitle="Have a question about your water supply, purifier servicing, or choosing between brands? Connect directly via WhatsApp or start with our water assessment tool."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Business details & direct channels */}
            <div className="space-y-6 lg:col-span-6">
              <div className="crown-surface rounded-xl border border-[#C6DAEA] p-5 shadow-sm sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#073B5C]">
                  {BUSINESS_CONFIG.brandName}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#1261A0]">
                  Water Purification &amp; Filtration Solutions &bull; Bengaluru, Karnataka
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1261A0]" />
                    <div>
                      <dt className="font-semibold text-[#073B5C]">Address</dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-[#172B3A]">
                        {BUSINESS_CONFIG.address.fullAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1261A0]" />
                    <div>
                      <dt className="font-semibold text-[#073B5C]">Phone</dt>
                      <dd className="mt-0.5 text-xs font-medium text-[#172B3A]">
                        <a
                          href={BUSINESS_CONFIG.contact.phoneHref}
                          onClick={() =>
                            trackConversionEvent('phone_call_click', { label: 'contact_page' })
                          }
                          className="hover:text-[#1261A0]"
                        >
                          {BUSINESS_CONFIG.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1261A0]" />
                    <div>
                      <dt className="font-semibold text-[#073B5C]">WhatsApp</dt>
                      <dd className="mt-0.5 text-xs font-medium text-[#172B3A]">
                        <a
                          href={buildWhatsAppLink()}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent('whatsapp_click', { label: 'contact_page_number' })
                          }
                          className="hover:text-[#1261A0]"
                        >
                          {BUSINESS_CONFIG.contact.whatsappDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1261A0]" />
                    <div>
                      <dt className="font-semibold text-[#073B5C]">Email (Placeholder)</dt>
                      <dd className="mt-0.5 text-xs text-[#64748B]">
                        <a
                          href={`mailto:${BUSINESS_CONFIG.contact.emailDisplay}`}
                          className="hover:text-[#073B5C]"
                        >
                          {BUSINESS_CONFIG.contact.emailDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1261A0]" />
                    <div>
                      <dt className="font-semibold text-[#073B5C]">Business Hours (Editable)</dt>
                      <dd className="mt-0.5 text-xs text-[#64748B]">
                        {BUSINESS_CONFIG.contact.businessHours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-3 border-t border-[#DCE7ED] pt-6 sm:flex-row">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', { label: 'contact_page_cta' })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#073B5C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#80DDE5]" />
                    Message on WhatsApp
                  </a>
                  <Link
                    to="/find-your-filter#water-source"
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-5 py-3 text-sm font-semibold text-[#073B5C] transition hover:border-[#36BFD0]"
                  >
                    Find Your Filter
                    <ArrowRight className="h-4 w-4 text-[#1261A0]" />
                  </Link>
                </div>
              </div>

              {/* Transparent local SEO target area matrix */}
              <div className="crown-surface rounded-xl border border-[#C6DAEA] p-6">
                <h3 className="font-serif text-base font-bold text-[#073B5C]">
                  Target Bengaluru Service Areas (Verification Pending)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  Dedicated locality landing pages are published only as coverage in each Bengaluru
                  neighborhood is formally confirmed, avoiding misleading doorway claims.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {BUSINESS_CONFIG.bengaluruTargetAreas.map((area) => (
                    <span
                      key={area.name}
                      className="rounded-md border border-[#DCE7ED] bg-[#F3F8FA] px-3 py-1.5 text-xs font-medium text-[#172B3A]"
                    >
                      {area.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps location */}
            <div className="space-y-6 lg:col-span-6">
              <div className="crown-surface overflow-hidden rounded-xl border border-[#C6DAEA] shadow-sm">
                <div className="border-b border-[#C6DAEA] bg-[#D5E5F2]/80 px-5 py-4">
                  <p className="text-xs font-bold text-[#073B5C]">
                    Crown Filters &mdash; East Bengaluru Location
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
                    {BUSINESS_CONFIG.address.fullAddress}
                  </p>
                </div>
                <iframe
                  title="Crown Filters B. Channasandra Outer Ring Road location map"
                  src={BUSINESS_CONFIG.address.googleMapsEmbedPlaceholderUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 sm:h-96"
                />
              </div>

              <div className="crown-surface rounded-xl border border-[#C6DAEA] p-6">
                <h3 className="font-serif text-base font-bold text-[#073B5C]">
                  Looking for Commercial Water Treatment?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  Offices, restaurants, hotels, hospitals, schools, and apartment complexes can
                  share capacity and raw water requirements directly on our commercial solutions
                  page.
                </p>
                <Link
                  to="/commercial-solutions"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1261A0] hover:text-[#073B5C]"
                >
                  Go to Commercial Solutions <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
