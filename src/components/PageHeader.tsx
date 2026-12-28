import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from './SeoHead';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-[#BDD5E8] bg-[#C8DDF0]/45 py-10 backdrop-blur-[1px] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={crumb.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#64748B]" />}
                {isLast ? (
                  <span className="font-semibold text-[#073B5C]" aria-current="page">
                    {crumb.name}
                  </span>
                ) : (
                  <Link to={crumb.path} className="text-[#64748B] hover:text-[#1261A0]">
                    {crumb.name}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1261A0]">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl font-[Manrope] text-3xl font-extrabold tracking-tight text-[#073B5C] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#64748B]">{subtitle}</p>
      </div>
    </section>
  );
}

