/**
 * Central business configuration for Crown Filters.
 */

export const BUSINESS_CONFIG = {
  brandName: 'Crown Filters',
  tagline: 'The right water solution starts with the right questions.',
  philosophy: "We don't believe in selling the biggest filter. We believe in finding the right one.",
  principle: 'Understand the water. Understand the need. Recommend the right solution.',
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',

  verificationStatus: 'verified' as 'pending_verification' | 'verified',
  address: {
    fullAddress:
      '369/1, 4th Cross, B. Channasandra Outer Ring Road, bridge, near Ramamurthy Nagar, Bengaluru, Karnataka 560043',
    line1: '369/1, 4th Cross, B. Channasandra Outer Ring Road, bridge, near Ramamurthy Nagar',
    corridorReference: 'B. Channasandra / Ramamurthy Nagar Outer Ring Road, Bengaluru',
    cityStatePin: 'Bengaluru, Karnataka 560043',
    mapsReferenceCoords: {
      lat: 13.0095512,
      lng: 77.6622827,
      note: 'Crown Filters service location near Ramamurthy Nagar Outer Ring Road bridge, B. Channasandra.',
    },
    googleMapsEmbedPlaceholderUrl:
      'https://maps.google.com/maps?q=369%2F1,+4th+Cross,+B.+Channasandra+Outer+Ring+Road,+near+Ramamurthy+Nagar,+Bengaluru,+Karnataka+560043&z=15&output=embed',
  },

  contact: {
    phoneDisplay: '+91 89197 29694',
    phoneHref: 'tel:+918919729694',
    phoneVerified: true,
    whatsappNumber: '918919729694',
    whatsappDisplay: '+91 89197 29694',
    whatsappVerified: true,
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
    { name: 'Ramamurthy Nagar', status: 'Primary Corridor' },
    { name: 'Banaswadi', status: 'Nearby Corridor' },
    { name: 'Horamavu', status: 'Pending Coverage Confirmation' },
    { name: 'Kasturi Nagar', status: 'Nearby Corridor' },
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
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${message}`;
}
