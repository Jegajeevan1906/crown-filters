/**
 * Central business configuration for Crown Filters.
 * All unverified contact, address, and analytics IDs are explicitly marked editable
 * pending business verification so no unverified details are misrepresented.
 */

export const BUSINESS_CONFIG = {
  brandName: 'Crown Filters',
  tagline: 'The right water solution starts with the right questions.',
  philosophy: "We don't believe in selling the biggest filter. We believe in finding the right one.",
  principle: 'Understand the water. Understand the need. Recommend the right solution.',
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',

  // Editable placeholders pending final verification
  verificationStatus: 'pending_verification' as 'pending_verification' | 'verified',
  address: {
    line1: '[Address Line 1 — East Bengaluru Office Pending Verification]',
    corridorReference: 'Kasturi Nagar / Ramamurthy Nagar / Banaswadi Reference Corridor, East Bengaluru',
    cityStatePin: 'Bengaluru, Karnataka — [PIN Code Pending Verification]',
    mapsReferenceCoords: {
      lat: 13.0095512,
      lng: 77.6622827,
      note: 'Geographical reference area only; exact storefront address editable upon verification.',
    },
    googleMapsEmbedPlaceholderUrl:
      'https://maps.google.com/maps?q=13.0095512,77.6622827&z=14&output=embed',
  },

  contact: {
    phoneDisplay: '+91 [Phone Number Pending Verification]',
    phoneHref: 'tel:+910000000000',
    phoneVerified: false,
    whatsappNumber: '910000000000', // Replace with verified 12-digit E.164 WhatsApp number (without +)
    whatsappDisplay: '+91 [WhatsApp Number Pending Verification]',
    whatsappVerified: false,
    whatsappDefaultMessage:
      'Hello Crown Filters, I would like to know more about your water purification solutions. Please help me understand which system would be suitable for my requirements.',
    emailDisplay: 'hello@crownfilters.in',
    emailVerified: false,
    businessHours: 'Monday – Saturday: 9:30 AM – 7:00 PM (Editable — Confirm Hours)',
  },

  googleBusinessProfile: {
    profileUrl: '', // Populate with verified Google Business Profile URL once active
    isConnected: false,
  },

  // Analytics & Digital Marketing Tracking IDs (replace placeholders before launch)
  analytics: {
    ga4MeasurementId: 'G-XXXXXXXXXX',
    gtmContainerId: 'GTM-XXXXXXX',
    googleSearchConsoleVerification: 'GSC_VERIFICATION_TOKEN_PLACEHOLDER',
  },

  // Target service corridors in Bengaluru — listed transparently for local planning until coverage is confirmed
  bengaluruTargetAreas: [
    { name: 'Ramamurthy Nagar', status: 'Pending Coverage Confirmation' },
    { name: 'Banaswadi', status: 'Pending Coverage Confirmation' },
    { name: 'Horamavu', status: 'Pending Coverage Confirmation' },
    { name: 'Kasturi Nagar', status: 'Pending Coverage Confirmation' },
    { name: 'Kalyan Nagar', status: 'Pending Coverage Confirmation' },
    { name: 'Hennur', status: 'Pending Coverage Confirmation' },
    { name: 'Indiranagar', status: 'Pending Coverage Confirmation' },
    { name: 'Whitefield', status: 'Pending Coverage Confirmation' },
    { name: 'Marathahalli', status: 'Pending Coverage Confirmation' },
    { name: 'KR Puram', status: 'Pending Coverage Confirmation' },
  ],

  siteUrl: 'https://crownfilters.in',
} as const;

export function buildWhatsAppLink(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || BUSINESS_CONFIG.contact.whatsappDefaultMessage
  );
  // Uses wa.me with placeholder number when unverified; when verified, opens direct WhatsApp chat.
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${message}`;
}

