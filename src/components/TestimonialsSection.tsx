import { Link } from 'react-router-dom';
import { ExternalLink, MessageSquareQuote } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export interface VerifiedReview {
  id: string;
  authorName: string;
  locality: string;
  serviceType: string;
  quote: string;
  verifiedDate: string;
}

/**
 * Intentionally empty until real, verified customer feedback is supplied.
 * Never populate with fabricated reviews, names, or ratings.
 */
const VERIFIED_REVIEWS: VerifiedReview[] = [];

export function TestimonialsSection() {
  const { isConnected, profileUrl } = BUSINESS_CONFIG.googleBusinessProfile;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-[#DCE7ED] bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1261A0]">
              Customer Feedback
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-[Manrope] text-3xl font-bold text-[#073B5C] sm:text-4xl"
            >
              Good Water. Better Experiences.
            </h2>
          </div>

          {isConnected && profileUrl ? (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#C6DAEA] bg-[#E8F1F8] px-4 py-2.5 text-sm font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-[#EEF5FB] md:self-auto"
            >
              Google Business Profile
              <ExternalLink className="h-4 w-4 text-[#1261A0]" />
            </a>
          ) : (
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#C6DAEA] bg-[#E8F1F8] px-4 py-2.5 text-sm font-semibold text-[#073B5C] transition hover:border-[#36BFD0] hover:bg-[#EEF5FB] md:self-auto"
            >
              Google Business Profile (Coming Upon Verification)
              <ExternalLink className="h-4 w-4 text-[#64748B]" />
            </Link>
          )}
        </div>

        {VERIFIED_REVIEWS.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="crown-card flex flex-col justify-between p-6"
              >
                <p className="text-sm leading-relaxed text-[#172B3A]">&ldquo;{review.quote}&rdquo;</p>
                <footer className="mt-5 border-t border-[#DCE7ED] pt-4 text-xs">
                  <p className="font-bold text-[#073B5C]">{review.authorName}</p>
                  <p className="text-[#64748B]">
                    {review.locality} &bull; {review.serviceType}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="crown-surface mt-10 rounded-xl border border-[#C6DAEA] p-8 sm:p-10">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#C6DAEA] bg-[#EEF5FB] text-[#1261A0]">
                <MessageSquareQuote className="h-5 w-5" />
              </div>
              <p className="mt-4 font-[Manrope] text-lg font-bold text-[#073B5C]">
                Customer experiences will appear here.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                We publish verified customer feedback directly as installations, consultations, and
                servicing visits are completed—never simulated testimonials or invented ratings.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

