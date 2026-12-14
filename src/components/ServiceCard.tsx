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
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F8FA]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-md border border-white/25 bg-[#073B5C]/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white backdrop-blur-sm">
          SERVICE {service.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1261A0]">
          {service.name}
        </p>
        <h3 className="mt-1.5 font-[Manrope] text-lg font-bold leading-snug text-[#073B5C]">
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

        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          <Link
            to={service.route}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#DCE7ED] bg-[#F3F8FA] px-3.5 py-2.5 text-xs font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-white"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(service)}
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#073B5C] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1261A0]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}

