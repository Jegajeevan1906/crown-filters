import { useState, type FormEvent } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { trackConversionEvent } from '../services/analytics';
import { submitCrownForm, type SubmissionResult } from '../services/submissions';

export function FutureTeaserSection() {
  const [contactInput, setContactInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<SubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = contactInput.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
    const digits = cleaned.replace(/\D/g, '');
    const isPhone = digits.length >= 10;

    if (!isEmail && !isPhone) {
      setError('Please enter a valid email address or 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const result = await submitCrownForm('future_launch_subscription', {
        contactChannel: isEmail ? 'email' : 'mobile',
        contactValue: cleaned,
      });
      trackConversionEvent('future_launch_subscribe', {
        category: isEmail ? 'email' : 'mobile',
      });
      setReceipt(result);
      setContactInput('');
    } catch {
      setError('Could not save your update request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="future-brand-heading"
      className="relative overflow-hidden bg-[#073B5C] py-20 text-white"
    >
      {/* Subtle architectural aqua illumination & background abstract refraction */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/future-teaser.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#073B5C] via-[#073B5C]/90 to-[#073B5C]/75" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#36BFD0]/40 bg-[#1261A0]/35 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#80DDE5]">
              OUR NEXT CHAPTER &ndash; COMING SOON
            </span>
            <h2
              id="future-brand-heading"
              className="mt-5 font-[Manrope] text-3xl font-bold leading-tight text-white sm:text-4xl"
            >
              Something New Is Taking Shape.
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-[#DCE7ED]">
              <p>
                We&apos;ve spent time understanding water, studying filtration technologies and
                listening to what customers actually need.
              </p>
              <p className="font-medium text-white">And we&apos;re not stopping there.</p>
              <p>
                Crown Filters is working towards introducing its own brand of water purification
                solutions in the future.
              </p>
              <p className="text-[#80DDE5]">
                A new chapter. A fresh perspective. The same commitment to understanding water
                better.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#80DDE5]">
                <Bell className="h-4.5 w-4.5" />
                <span>Launch Notifications</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#DCE7ED]">
                Receive an update when Crown Filters introduces its upcoming purification line.
              </p>

              {receipt ? (
                <div className="mt-5 rounded-lg border border-[#36BFD0]/40 bg-[#073B5C]/80 p-4 text-sm">
                  <div className="flex items-center gap-2 font-semibold text-[#80DDE5]">
                    <CheckCircle2 className="h-4 w-4" />
                    You are on the list ({receipt.referenceId})
                  </div>
                  <p className="mt-1.5 text-xs text-[#DCE7ED]">
                    We will reach out only when future brand launch milestones are confirmed.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                  <div>
                    <label
                      htmlFor="future-launch-contact"
                      className="mb-1.5 block text-xs font-medium text-[#DCE7ED]"
                    >
                      Email address or mobile number
                    </label>
                    <input
                      id="future-launch-contact"
                      type="text"
                      required
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                      placeholder="you@example.com or 10-digit mobile"
                      className="w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#36BFD0] focus:ring-2 focus:ring-[#36BFD0]/30"
                    />
                  </div>
                  {error && <p className="text-xs text-red-300">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-lg bg-[#36BFD0] px-5 py-2.5 text-sm font-bold text-[#073B5C] transition hover:bg-[#80DDE5] disabled:opacity-60"
                  >
                    {submitting ? 'Saving...' : 'Stay Updated'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

