import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { BrandCard } from '../components/BrandCard';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { BRANDS, type BrandItem } from '../data/brands';

interface BrandsPageProps {
  onEnquireBrand: (brand: BrandItem) => void;
}

export function BrandsPage({ onEnquireBrand }: BrandsPageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Water Purifier Brands', path: '/brands' },
  ];

  return (
    <>
      <SeoHead
        title="Water Purifier Brands in Bengaluru | Compare 9 Brands | Crown Filters"
        description="Explore KENT, Aquaguard – Eureka Forbes, Livpure, AO Smith, Atomberg, Havells, Pureit, ZeroB, and LG water purifier categories with unbiased source-water guidance."
        canonicalPath="/brands"
        breadcrumbs={breadcrumbs}
      />

      <PageHeader
        eyebrow="Water Purifier Brands"
        title="Brands We Bring to Your Water."
        subtitle="Different names. Different technologies. One place to find the right fit."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-transparent py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-serif text-2xl font-bold text-[#073B5C] sm:text-3xl">
              Your Favourite Brands. Our Focus on the Right Fit.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Whether you already have a brand in mind or are starting from scratch, we help you
              understand your options. Compare technologies, discuss your requirements and choose a
              system that suits your water and everyday usage.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand) => (
              <BrandCard key={brand.id} brand={brand} onEnquire={onEnquireBrand} />
            ))}
          </div>

          {/* CTA band */}
          <div className="crown-surface mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#C6DAEA] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#073B5C]">
                Not Sure Which Brand to Choose?
              </h3>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Tell us about your water. We&apos;ll help narrow down the options.
              </p>
            </div>
            <Link
              to="/find-your-filter#water-source"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#073B5C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1261A0]"
            >
              Find My Filter
              <ArrowRight className="h-4 w-4 text-[#80DDE5]" />
            </Link>
          </div>

          {/* Transparent trademark & multi-brand disclosure */}
          <div className="crown-surface mt-8 flex items-start gap-3 rounded-lg border border-[#C6DAEA] p-4 text-xs leading-relaxed text-[#64748B]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#1261A0]" />
            <p>
              <strong>Brand &amp; Trademark Notice:</strong> Crown Filters provides independent
              consultation, comparative guidance, and multi-brand water purifier support. Brand
              names and logos displayed here remain the property of their respective owners.
              Listing a brand does not imply official authorised dealership or manufacturer-partner
              status unless independently stated and verified. Model availability and exact
              specifications are confirmed during consultation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

