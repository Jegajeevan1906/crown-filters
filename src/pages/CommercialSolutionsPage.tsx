import { useState, type FormEvent } from 'react';
import { Building2, CheckCircle2, MessageCircle, ShieldCheck, Wrench } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppLink } from '../config/business';
import { trackConversionEvent } from '../services/analytics';
import { submitCrownForm, type SubmissionResult } from '../services/submissions';

const SECTORS = [
  'Hotels and Restaurants',
  'Hospitals',
  'Educational Institutions',
  'Corporate Offices',
  'Apartment Complexes',
  'Manufacturing Facilities',
  'Industrial Units',
];

const CAPABILITIES = [
  {
    title: 'Commercial RO Plants',
    desc: 'Skid-mounted commercial systems scoped around peak hourly demand, available utility footprint, and raw water profile.',
  },
  {
    title: 'Industrial RO Systems',
    desc: 'Process-ready multi-vessel configurations planned in coordination with inlet water analysis and daily operational schedules.',
  },
  {
    title: 'Water Softeners',
    desc: 'Commercial cation-exchange vessels sized to protect kitchen dishwashers, boilers, chillers, and plumbing networks from scaling.',
  },
  {
    title: 'Custom Filtration Configurations',
    desc: 'Pre-treatment sand/carbon vessels, ultrafiltration, UV disinfection, and antiscalant dosing combined only where raw water requires them.',
  },
  {
    title: 'Installation & Commissioning',
    desc: 'Tidy piping alignment, booster/feed pump coordination, pressure testing, and operator handoff orientation.',
  },
  {
    title: 'Maintenance & Technical Consultation',
    desc: 'Preventive media checks, membrane performance monitoring, valve servicing, and troubleshooting to reduce unplanned downtime.',
  },
];

export function CommercialSolutionsPage() {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [industry, setIndustry] = useState('Hotels and Restaurants');
  const [requiredCapacity, setRequiredCapacity] = useState('');
  const [dailyConsumption, setDailyConsumption] = useState('');
  const [location, setLocation] = useState('');
  const [requirements, setRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SubmissionResult | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Commercial Solutions', path: '/commercial-solutions' },
  ];

  const buildCommercialWhatsAppMessage = () =>
    [
      'Hello Crown Filters, I would like a commercial water treatment consultation:',
      `Company Name: ${companyName.trim()}`,
      `Contact Person: ${contactPerson.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      `Industry: ${industry}`,
      requiredCapacity.trim() ? `Required Capacity: ${requiredCapacity.trim()}` : '',
      dailyConsumption.trim() ? `Daily Consumption: ${dailyConsumption.trim()}` : '',
      location.trim() ? `Location: ${location.trim()}` : '',
      requirements.trim() ? `Additional Requirements: ${requirements.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactPerson.trim() || phone.replace(/\D/g, '').length < 10) {
      setError('Please enter Company Name, Contact Person, and a valid 10-digit phone number.');
      return;
    }

    setError('');
    setSubmitting(true);

    // Send filled commercial enquiry directly to registered WhatsApp number synchronously on submit
    window.open(buildWhatsAppLink(buildCommercialWhatsAppMessage()), '_blank', 'noopener,noreferrer');
    trackConversionEvent('whatsapp_click', { label: 'commercial_submit_redirect' });

    try {
      const result = await submitCrownForm('commercial_enquiry', {
        companyName: companyName.trim(),
        contactPerson: contactPerson.trim(),
        phone: phone.trim(),
        email: email.trim(),
        industry,
        requiredCapacity: requiredCapacity.trim(),
        dailyConsumption: dailyConsumption.trim(),
        location: location.trim(),
        requirements: requirements.trim(),
      });
      trackConversionEvent('commercial_enquiry_submit', {
        category: industry,
        label: location.trim() || 'Bengaluru',
      });
      setReceipt(result);
    } catch {
      setError('Unable to submit commercial enquiry right now. Please connect on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Commercial RO Systems & Industrial Water Solutions in Bengaluru | Crown Filters"
        description="Commercial RO plants, water softeners, and technical water consultation for hotels, hospitals, offices, apartments, schools, and industrial facilities in Bengaluru."
        canonicalPath="/commercial-solutions"
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="Commercial & Institutional"
        title="Water Solutions Built for More Than a Household."
        subtitle="Commercial water treatment shouldn't rely on guesswork or oversized domestic promises. We scope solutions around real usage, source water, and maintainable components."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Intro + photo */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-serif text-2xl font-bold text-[#073B5C] sm:text-3xl">
                Capacity Planning Grounded in Operational Reality.
              </h2>
              <p className="text-base leading-relaxed text-[#172B3A]">
                Commercial kitchens, hospitals, schools, apartment complexes, and offices face higher
                duty cycles, stricter reliability expectations, and varied raw water conditions.
                Picking the wrong configuration leads to frequent membrane fouling, insufficient
                peak-hour storage, or avoidable maintenance interruptions.
              </p>
              <p className="text-sm leading-relaxed text-[#64748B]">
                We begin by evaluating your water source, estimated daily and peak hourly flow,
                storage setup, and operational requirements before recommending suitable systems or
                configurations—without claiming inflated plant specs before site assessment.
              </p>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                  Target Sectors
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SECTORS.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-md border border-[#DCE7ED] bg-[#F3F8FA] px-3 py-1.5 text-xs font-semibold text-[#073B5C]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#DCE7ED] bg-[#F3F8FA]">
                <img
                  src="/images/services/commercial-ro.webp"
                  alt="Modern commercial reverse osmosis water filtration skid plant"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 6 Commercial capabilities */}
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <div key={cap.title} className="crown-card p-6">
                <span className="text-xs font-bold tracking-[0.12em] text-[#1261A0]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-lg font-bold text-[#073B5C]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{cap.desc}</p>
              </div>
            ))}
          </div>

          {/* Commercial Enquiry Form */}
          <div
            id="commercial-enquiry"
            className="mt-16 grid grid-cols-1 gap-10 rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
                <Building2 className="h-4 w-4" />
                Commercial Consultation
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#073B5C] sm:text-3xl">
                Discuss Your Commercial Requirement.
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B]">
                Share your facility type, location, and approximate daily water need. Even if exact
                TDS or LPH figures aren&apos;t finalized yet, our team helps map them sensibly.
              </p>

              <div className="space-y-3 border-t border-[#DCE7ED] pt-5 text-xs text-[#172B3A]">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1261A0]" />
                  <span>Realistic scoping based on verified inlet water quality and consumption.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#1261A0]" />
                  <span>
                    Supports both new setups and maintenance / membrane care for existing plants.
                  </span>
                </div>
              </div>

              <a
                href={buildWhatsAppLink(
                  'Hello Crown Filters, I would like to discuss a commercial water purification or softening requirement.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_click', { label: 'commercial_page_whatsapp' })
                }
                className="inline-flex items-center gap-2 rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-4 py-2.5 text-xs font-semibold text-[#073B5C] hover:border-[#36BFD0]"
              >
                <MessageCircle className="h-4 w-4 text-[#1261A0]" />
                Connect on WhatsApp
              </a>
            </div>

            <div className="crown-surface rounded-xl border border-[#C6DAEA] p-6 sm:p-8 lg:col-span-7">
              {receipt ? (
                <div className="py-6">
                  <CheckCircle2 className="h-10 w-10 text-[#1261A0]" />
                  <h3 className="mt-3 font-serif text-xl font-bold text-[#073B5C]">
                    Commercial Enquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">
                    Reference ID:{' '}
                    <span className="font-semibold text-[#073B5C]">{receipt.referenceId}</span>.
                    Your commercial details are formatted for our registered WhatsApp number (+91
                    89197 29694). If WhatsApp did not open automatically, use the button below.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppLink(buildCommercialWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('whatsapp_click', {
                          label: 'commercial_receipt_whatsapp',
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-[#073B5C] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261A0]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#80DDE5]" />
                      Send / Reopen Message on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setCompanyName('');
                        setRequirements('');
                      }}
                      className="rounded-lg border border-[#DCE7ED] px-4 py-2.5 text-xs font-semibold text-[#073B5C] hover:bg-[#F3F8FA]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Organization / Facility name"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        placeholder="Full name"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit contact number"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="work@company.com"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Industry
                      </label>
                      <select
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      >
                        {SECTORS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                        <option value="Other Commercial">Other Commercial</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Required Capacity (if estimated)
                      </label>
                      <input
                        type="text"
                        value={requiredCapacity}
                        onChange={(e) => setRequiredCapacity(e.target.value)}
                        placeholder="e.g. 250 LPH or Need Assessment"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Daily Water Consumption
                      </label>
                      <input
                        type="text"
                        value={dailyConsumption}
                        onChange={(e) => setDailyConsumption(e.target.value)}
                        placeholder="Approx. litres per day"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                        Location
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Area / Industrial zone in Bengaluru"
                        className="crown-input w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#172B3A]">
                      Additional Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="Raw water source (borewell/tanker), existing plant issues, or installation timeline..."
                      className="crown-input w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-[#1261A0] focus:ring-2 focus:ring-[#36BFD0]/25"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-lg bg-[#073B5C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0] disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Enquiry...' : 'Discuss Your Commercial Requirement'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

