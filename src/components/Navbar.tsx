import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '../config/business';
import { SERVICES } from '../data/services';
import { trackConversionEvent } from '../services/analytics';
import { CrownLogo } from './CrownLogo';

interface NavbarProps {
  onOpenConsultation: (subject?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services', hasServicesDropdown: true },
  { label: 'Water Purifier Brands', to: '/brands' },
  { label: 'Find Your Filter', to: '/find-your-filter' },
  { label: 'Commercial Solutions', to: '/commercial-solutions' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar({ onOpenConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'border-b border-[#BDD5E8] bg-[#DFECF7]/95 shadow-[0_6px_20px_-10px_rgba(7,59,92,0.14)]'
            : 'border-b border-[#BDD5E8]/85 bg-[#DFECF7]/92'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Crown Filters Home" className="min-w-0 shrink-0">
            <CrownLogo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((item) =>
              item.hasServicesDropdown ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center">
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[14px] font-medium transition ${
                          isActive
                            ? 'bg-[#EAF2F9] font-semibold text-[#073B5C]'
                            : 'text-[#172B3A] hover:bg-[#EAF2F9] hover:text-[#1261A0]'
                        }`
                      }
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                    </NavLink>
                  </div>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-72 pt-1.5">
                      <div className="rounded-lg border border-[#C6DAEA] bg-[#EAF2F9] p-2 shadow-xl">
                        {SERVICES.map((svc) => (
                          <Link
                            key={svc.id}
                            to={svc.route}
                            className="block rounded-md px-3 py-2 transition hover:bg-[#DCE8F2]"
                          >
                            <p className="text-[13.5px] font-semibold text-[#073B5C]">{svc.name}</p>
                            <p className="line-clamp-1 text-xs text-[#64748B]">{svc.heading}</p>
                          </Link>
                        ))}
                        <div className="mt-1 border-t border-[#C6DAEA] pt-1">
                          <Link
                            to="/components"
                            className="block rounded-md px-3 py-2 text-xs font-semibold text-[#1261A0] hover:bg-[#DCE8F2]"
                          >
                            Components &amp; Filtration Technology &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-md px-2.5 py-2 text-[14px] font-medium whitespace-nowrap transition ${
                      isActive
                        ? 'bg-[#EAF2F9] font-semibold text-[#073B5C]'
                        : 'text-[#172B3A] hover:bg-[#EAF2F9] hover:text-[#1261A0]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Crown Filters on WhatsApp"
              title="WhatsApp Crown Filters"
              onClick={() => trackConversionEvent('whatsapp_click', { label: 'navbar_icon' })}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-[#36BFD0]/15"
            >
              <MessageCircle className="h-4.5 w-4.5 text-[#1261A0]" />
            </a>

            <button
              type="button"
              onClick={() => onOpenConsultation('Get a Water Filtration Consultation')}
              className="hidden rounded-lg bg-[#073B5C] px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#1261A0] sm:inline-flex"
            >
              Get a Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] text-[#073B5C] xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive mobile drawer rendered outside header so fixed positioning uses full viewport */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[74px] bottom-0 z-50 overflow-y-auto border-t border-[#C6DAEA] bg-[#E2EEF7] px-4 pb-10 pt-4 xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-3 text-base font-medium ${
                    isActive
                      ? 'bg-[#EEF5FB] font-semibold text-[#073B5C]'
                      : 'text-[#172B3A] hover:bg-[#EEF5FB]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="border-t border-[#C6DAEA] pt-3">
              <p className="px-3.5 pb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Explore More
              </p>
              <Link
                to="/components"
                className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-[#EEF5FB]"
              >
                Filtration Components
              </Link>
              <Link
                to="/water-journal"
                className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-[#EEF5FB]"
              >
                The Water Journal
              </Link>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-[#C6DAEA] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation('Get a Water Filtration Consultation');
                }}
                className="w-full rounded-lg bg-[#073B5C] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Get a Consultation
              </button>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_click', { label: 'mobile_drawer' })}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-4 py-3 text-sm font-semibold text-[#073B5C]"
              >
                <MessageCircle className="h-4 w-4 text-[#1261A0]" />
                Talk on WhatsApp
              </a>
              <a
                href="tel:+918919729694"
                onClick={() => trackConversionEvent('phone_call_click', { label: 'mobile_drawer' })}
                className="flex w-full items-center justify-center rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] px-4 py-2.5 text-sm font-semibold text-[#172B3A]"
              >
                Call +91 89197 29694
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
