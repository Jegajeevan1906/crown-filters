import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppLink } from '../config/business';
import { BRANDS, getBrandBySlug, type BrandItem } from '../data/brands';
import { trackConversionEvent } from '../services/analytics';
import { NotFoundPage } from './LegalPages';

interface BrandDetailPageProps {
  onEnquireBrand: (brand: BrandItem) => void;
}

export function BrandDetailPage({ onEnquireBrand }: BrandDetailPageProps) {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const brand = brandSlug ? getBrandBySlug(brandSlug) : undefined;

  if (!brand) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Water Purifier Brands', path: '/brands' },
    { name: brand.displayName, path: brand.route },
  ];

  const relatedBrands = BRANDS.filter((b) => b.slug !== brand.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={brand.seo.title}
        description={brand.seo.description}
        canonicalPath={brand.route}
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="Brand Technology Guidance"
        title={brand.displayName}
        subtitle={brand.shortIntro}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left visual showcase */}
            <div className="lg:col-span-5">
              <div className="crown-surface overflow-hidden rounded-xl border border-[#C6DAEA]">
                <div className="flex items-center justify-between border-b border-[#C6DAEA] bg-[#D8E7F4]/80 px-5 py-4">
                  <div
                    className={`inline-flex h-10 items-center rounded-md px-3 ${
                      brand.logoDarkBg ? 'bg-[#073B5C]' : 'border border-[#C6DAEA] bg-[#F1F7FC]'
                    }`}
                  >
                    <img
                      src={brand.logo}
                      alt={`${brand.displayName} official logo`}
                      className="h-6 w-auto max-w-[140px] object-contain"
                    />
                  </div>
                  <a
                    href={brand.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1261A0] hover:text-[#073B5C]"
                  >
                    Official Website
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="flex aspect-square items-center justify-center bg-[#EEF5FB] p-8">
                  <img
                    src={brand.productImage}
                    alt={brand.productImageAlt}
                    className="max-h-72 w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Right educational overview */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-[Manrope] text-2xl font-bold text-[#073B5C]">
                  Understanding {brand.name} for Your Water Source
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#172B3A]">{brand.overview}</p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] p-5">
                  <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-[0.1em] text-[#1261A0]">
                    Available Purifier Categories
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#172B3A]">
                    {brand.availableCategories.map((cat) => (
                      <li key={cat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#36BFD0]" />
                        <span>{cat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#DCE7ED] bg-[#F3F8FA] p-5">
                  <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-[0.1em] text-[#1261A0]">
                    Notable Technologies
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#172B3A]">
                    {brand.keyTechnologies.map((tech) => (
                      <li key={tech} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1261A0]" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-[Manrope] text-lg font-bold text-[#073B5C]">
                  Where {brand.name} Typically Fits Well
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#172B3A]">
                  {brand.whereItFitsBest.map((fit) => (
                    <li
                      key={fit}
                      className="flex items-start gap-2.5 rounded-lg border border-[#DCE7ED] px-4 py-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#36BFD0]" />
                      <span>{fit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquireBrand(brand)}
                  className="rounded-lg bg-[#073B5C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
                >
                  Enquire About {brand.name}
                </button>
                <a
                  href={buildWhatsAppLink(
                    `Hello Crown Filters, I would like guidance on whether a ${brand.displayName} purifier suits my water supply.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('whatsapp_click', {
                      label: 'brand_detail_whatsapp',
                      brand: brand.name,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] px-5 py-3 text-sm font-semibold text-[#073B5C] hover:border-[#36BFD0]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1261A0]" />
                  Ask on WhatsApp
                </a>
                <Link
                  to="/find-your-filter"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7ED] px-5 py-3 text-sm font-semibold text-[#172B3A] hover:bg-[#F3F8FA]"
                >
                  Find My Filter <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] p-4 text-xs leading-relaxed text-[#64748B]">
                Note: {brand.displayName} names and logos remain the property of their respective
                owners. Crown Filters offers independent multi-brand selection guidance and
                maintenance support; specific model availability and pricing are verified during
                consultation.
              </p>
            </div>
          </div>

          {/* Explore other brands */}
          <div className="mt-16 border-t border-[#DCE7ED] pt-12">
            <div className="flex items-center justify-between">
              <h2 className="font-[Manrope] text-xl font-bold text-[#073B5C]">
                Compare Other Brands
              </h2>
              <Link
                to="/brands"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1261A0]"
              >
                <ArrowLeft className="h-4 w-4" /> All 9 Brands
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedBrands.map((item) => (
                <Link
                  key={item.slug}
                  to={item.route}
                  className="crown-card flex items-center gap-4 p-4"
                >
                  <img
                    src={item.productImage}
                    alt={item.productImageAlt}
                    className="h-16 w-16 shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-[Manrope] text-sm font-bold text-[#073B5C]">
                      {item.displayName}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#64748B]">{item.shortIntro}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
