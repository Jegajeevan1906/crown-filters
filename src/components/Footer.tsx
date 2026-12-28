import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, BUSINESS_CONFIG } from '../config/business';
import { SERVICES } from '../data/services';
import { trackConversionEvent } from '../services/analytics';
import { CrownLogo } from './CrownLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#DCE7ED] bg-[#073B5C] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <CrownLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#DCE7ED]">
              &ldquo;{BUSINESS_CONFIG.philosophy}&rdquo;
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-[#80DDE5]">
              Understand the water. Understand the need. Recommend the right solution.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_click', { label: 'footer_button' })}
                className="inline-flex items-center gap-2 rounded-lg border border-[#36BFD0]/40 bg-[#1261A0]/40 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#36BFD0]/25"
              >
                <MessageCircle className="h-4 w-4 text-[#80DDE5]" />
                WhatsApp Consultation
              </a>
              <Link
                to="/find-your-filter"
                className="inline-flex items-center rounded-lg bg-[#36BFD0] px-4 py-2 text-xs font-semibold text-[#073B5C] transition hover:bg-[#80DDE5]"
              >
                Find Your Filter
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-[0.12em] text-[#80DDE5]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCE7ED]">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link to={svc.route} className="transition hover:text-white">
                    {svc.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/components" className="transition hover:text-white">
                  Filtration Components
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-[0.12em] text-[#80DDE5]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCE7ED]">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/brands" className="transition hover:text-white">
                  Purifier Brands
                </Link>
              </li>
              <li>
                <Link to="/commercial-solutions" className="transition hover:text-white">
                  Commercial RO
                </Link>
              </li>
              <li>
                <Link to="/water-journal" className="transition hover:text-white">
                  The Water Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Bengaluru & editable contact details */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-[0.12em] text-[#80DDE5]">
              Bengaluru Consultation Desk
            </h3>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#DCE7ED]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#36BFD0]" />
                <span>
                  {BUSINESS_CONFIG.address.corridorReference}
                  <br />
                  <span className="text-[#80DDE5]/90">{BUSINESS_CONFIG.address.line1}</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#36BFD0]" />
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  onClick={() =>
                    trackConversionEvent('phone_call_click', { label: 'footer_phone' })
                  }
                  className="hover:text-white"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#36BFD0]" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.emailDisplay}`}
                  className="hover:text-white"
                >
                  {BUSINESS_CONFIG.contact.emailDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#36BFD0]" />
                <span>{BUSINESS_CONFIG.contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & attribution bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-7 text-xs text-[#DCE7ED]/85 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} Crown Filters, Bengaluru. All rights reserved.
            </p>
            <p className="text-[11px] text-[#DCE7ED]/70">
              Third-party brand names and logos remain the property of their respective owners.
              Business address and email placeholders remain editable pending final verification.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 shrink-0">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-white">
              Sitemap &amp; Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

