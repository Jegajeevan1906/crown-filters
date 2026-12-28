import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BrandItem } from '../data/brands';

interface BrandCardProps {
  brand: BrandItem;
  onEnquire: (brand: BrandItem) => void;
}

export function BrandCard({ brand, onEnquire }: BrandCardProps) {
  return (
    <article className="crown-card flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C6DAEA] bg-[#E2EEF7]/85 px-5 py-3.5">
        <div
          className={`flex h-10 items-center rounded-md px-2.5 ${
            brand.logoDarkBg ? 'bg-[#073B5C]' : 'border border-[#C6DAEA] bg-[#F1F7FC]'
          }`}
        >
          <img
            src={brand.logo}
            alt={`${brand.displayName} official logo`}
            loading="lazy"
            className="h-6 w-auto max-w-[120px] object-contain"
          />
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">Multi-Brand Guidance</span>
      </div>

      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#EAF2F9]/75 p-5">
        <img
          src={brand.productImage}
          alt={brand.productImageAlt}
          loading="lazy"
          className="max-h-48 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col border-t border-[#C6DAEA] p-5">
        <h3 className="font-[Manrope] text-lg font-bold text-[#073B5C]">{brand.displayName}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{brand.shortIntro}</p>

        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1261A0]">
            Available Categories
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {brand.availableCategories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="rounded-md border border-[#C6DAEA] bg-[#E2EEF7] px-2 py-1 text-[11px] font-medium text-[#172B3A]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2.5 pt-5 sm:flex-row">
          <Link
            to={brand.route}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#C6DAEA] bg-[#E2EEF7] px-3 py-2.5 text-xs font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-[#EEF5FB]"
          >
            Explore Brand
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(brand)}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-lg bg-[#073B5C] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261A0]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
