import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  onEnquire: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onEnquire }: ServiceCardProps) {
  return (
    <article className="crown-card flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[#C6DAEA] bg-[#E2EEF7]/85 px-5 py-3">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
          {service.name}
        </span>
        <span className="shrink-0 rounded bg-[#073B5C] px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-white">
          SERVICE {service.number}
        </span>
      </div>

      <div className="aspect-[16/10] w-full overflow-hidden bg-[#E2EEF7]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-[Manrope] text-lg font-bold leading-snug text-[#073B5C]">
          {service.heading}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{service.description}</p>

        <ul className="mt-4 space-y-1.5 border-t border-[#DCE7ED] pt-4 text-xs text-[#172B3A]">
          {service.features.slice(0, 4).map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#36BFD0]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row">
          <Link
            to={service.route}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#C6DAEA] bg-[#E2EEF7] px-3.5 py-2.5 text-xs font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-[#EEF5FB]"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(service)}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-lg bg-[#073B5C] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261A0]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
