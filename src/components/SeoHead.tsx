import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Array<Record<string, unknown>>;
  ogType?: 'website' | 'article';
}

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Updates document title, canonical link, Open Graph metadata, and page-specific JSON-LD schemas
 * cleanly without relying on legacy Helmet peer-dependency wrappers.
 */
export function SeoHead({
  title,
  description,
  canonicalPath,
  breadcrumbs,
  schemas = [],
  ogType = 'website',
}: SeoHeadProps) {
  const canonicalUrl = `${BUSINESS_CONFIG.siteUrl}${canonicalPath === '/' ? '/' : canonicalPath}`;

  useEffect(() => {
    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // Clear prior dynamic JSON-LD blocks before writing current route schemas
    document.head
      .querySelectorAll('script[data-crown-schema="true"]')
      .forEach((node) => node.remove());

    const organizationSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness'],
      name: BUSINESS_CONFIG.brandName,
      url: BUSINESS_CONFIG.siteUrl,
      logo: `${BUSINESS_CONFIG.siteUrl}/images/crown-logo.webp`,
      telephone: BUSINESS_CONFIG.contact.phoneDisplay,
      description:
        'Water purification consultant and solutions provider offering RO installation, servicing, relocation, commercial RO systems, water softeners, and multi-brand filtration guidance in Bengaluru.',
      areaServed: {
        '@type': 'City',
        name: 'Bengaluru',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS_CONFIG.address.line1,
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560043',
        addressCountry: 'IN',
      },
    };

    const allSchemas: Array<Record<string, unknown>> = [organizationSchema, ...schemas];

    if (breadcrumbs && breadcrumbs.length > 0) {
      allSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${BUSINESS_CONFIG.siteUrl}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    allSchemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-crown-schema', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, canonicalUrl, ogType, breadcrumbs, schemas]);

  return null;
}

